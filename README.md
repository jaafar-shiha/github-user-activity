# GitHub User Activity CLI

A simple command-line application built with Node.js that fetches and displays the recent GitHub activity of any user using the GitHub REST API.

This project is part of the [roadmap.sh GitHub User Activity](https://roadmap.sh/projects/github-user-activity) challenge.

## Features

- Fetch recent activity for any GitHub user.
- Display activity in a human-readable format.
- Support multiple GitHub event types, including:
  - Push events
  - Issues and issue comments
  - Pull requests
  - Stars and forks
  - Repository creation and deletion
  - Releases
- Handle invalid usernames and API errors.
- No external dependencies required.

## Requirements

- [Node.js](https://nodejs.org/) v18 or later.
- An internet connection.

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/github-user-activity.git
```

Navigate to the project directory:

```bash
cd github-user-activity
```

No additional dependencies are required.

## Usage

Run the application with a GitHub username:

```bash
node index.js <username>
```

For example:

```bash
node index.js torvalds
```

The application fetches the user's recent GitHub events and displays them in the terminal.

### Example Output

```text
Recent GitHub activity:

- Pushed 3 commits to torvalds/linux
- Opened an issue in torvalds/linux
- Starred torvalds/some-project
- Forked torvalds/some-project
```

*Output is illustrative.*

## Error Handling

The application handles common errors:

- Missing username: Displays usage instructions.
- User not found: Reports that the GitHub user does not exist.
- API rate limiting or access denial: Displays an appropriate error.
- Network errors: Reports the failure without crashing unexpectedly.
- No recent activity: Displays a message indicating that no activity was found.

## Technologies

- **Node.js** – JavaScript runtime.
- **GitHub REST API** – Source of user activity.
- **Fetch API** – Native HTTP requests.
- **JavaScript (ES Modules)** – Application implementation.

## Project Structure

```text
github-user-activity/
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## What I Learned

Through this project, I practiced:

- Working with command-line arguments using `process.argv`.
- Making HTTP requests using the native Fetch API.
- Handling asynchronous operations with `async/await`.
- Processing JSON responses.
- Handling HTTP errors and network exceptions.
- Working with JavaScript switch statements and functions.

## Reference

- [roadmap.sh – GitHub User Activity](https://roadmap.sh/projects/github-user-activity)
- [GitHub REST API – Events](https://docs.github.com/en/rest/activity/events)

## License

This project is open-source and available under the [MIT License](LICENSE).
