
const username = process.argv[2]?.trim();

async function fetchGitHubUserActivity(username) {
    const url = `https://api.github.com/users/${encodeURIComponent(username)}/events`;

    try {
        const response = await fetch(url, {
            headers: {
                Accept: 'application/vnd.github+json',
                'User-Agent': 'github-user-activity'
            }
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`GitHub user "${username}" not found.`);
            }

            if (response.status === 403 || response.status === 429) {
                throw new Error('GitHub API rate limit exceeded or access denied.');
            }

            throw new Error(`GitHub API error: ${response.status}`);
        }

        const events = await response.json();

        displayActivity(events);

    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exitCode = 1;
    }
}

function displayActivity(events) {
    if (events.length === 0) {
        console.log('No recent activity found.');
        return;
    }

    console.log('\nRecent GitHub activity:\n');

    for (const event of events) {
        console.log(`- ${describeEvent(event)}`);
    }
}

function describeEvent(event) {
    const repository = event.repo?.name ?? 'an unknown repository';
    const action = event.payload?.action;

    switch (event.type) {
        case 'PushEvent': {
            const commits = event.payload?.size ?? 0;
            return `Pushed ${commits} commits to ${repository}`;
        }

        case 'IssuesEvent':
            return `${capitalize(action ?? 'Updated')} an issue in ${repository}`;

        case 'IssueCommentEvent':
            return `Commented on an issue in ${repository}`;

        case 'PullRequestEvent':
            return `${capitalize(action ?? 'Updated')} a pull request in ${repository}`;

        case 'WatchEvent':
            return `Starred ${repository}`;

        case 'ForkEvent':
            return `Forked ${repository}`;

        case 'CreateEvent':
            return `Created a ${event.payload?.ref_type ?? 'resource'} in ${repository}`;

        case 'DeleteEvent':
            return `Deleted a ${event.payload?.ref_type ?? 'resource'} in ${repository}`;

        case 'ReleaseEvent':
            return `Published a release in ${repository}`;

        case 'PublicEvent':
            return `Made ${repository} public`;

        default:
            return `${event.type} in ${repository}`;
    }
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

async function main() {
    if (!username) {
        console.error('Please provide a GitHub username.');
        console.log('Usage: node index.js <username>');
        process.exitCode = 1;
        return;
    }

    await fetchGitHubUserActivity(username);
}

await main();
