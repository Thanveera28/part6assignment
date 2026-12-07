# Assignment Answer Sheet

## Task 2: Version Control & Git

Q2. What is Version Control System and why is it used?
Version Control System (VCS) is a tool that tracks and manages all changes made to code over time. It is used to store the complete history of a project, so we can go back to any old version if something goes wrong. It also prevents loss of code and helps multiple developers work on the same project without overwriting each other's work.

Q3. What command is used to save changes to the local repository in Git?
git commit
This command saves the staged changes to the local repository with a message describing what was changed.

## Task 3: GitHub & Collaboration

Q4. What is the purpose of a remote repository in GitHub?
A remote repository in GitHub is used to store our code online on the internet. Its main purpose is to share code with team members, take backup of code, and allow collaboration from different places. Team members can push, pull, and review code using the remote repository.

Q5. What command is used to upload local changes to the remote repository?
git push
This command uploads all local commits from our computer to the remote repository in GitHub.

## Task 4: Jenkins & CI/CD

Q6. What is Jenkins used for in Continuous Integration?
Jenkins is an open-source automation server used in Continuous Integration. It is used to automatically build, test, and deploy the code whenever a developer pushes new changes. It helps to find errors early, save time, and maintain good quality of software.

Q7. What is the role of a Webhook in a CI/CD pipeline?
A Webhook is an automatic notification sent from GitHub to Jenkins when an event happens, like push or pull request. Its role is to automatically trigger the CI/CD pipeline without manual work. So whenever code changes, Jenkins will automatically start building and testing.

## Task 5: GitHub Actions

Q8. What is the difference between Git and GitHub?
Git is a version control tool installed in our computer to track code changes locally. GitHub is a cloud-based website that stores Git repositories online. Git is used for version control, while GitHub is used for storing, sharing, and collaborating on code with team members.

Q9. What is the difference between git push and git pull?
git push is used to upload local commits from our computer to the remote repository in GitHub. git pull is used to download the latest changes from the remote repository to our local computer. Push sends data to GitHub, Pull brings data from GitHub.

## Task 6: API Testing Basics

Q10. What is a GET Request in API testing?
GET Request is used to retrieve or get data from the server. It only reads data and does not create, update, or delete any data. Example: Getting all booking details using GET /booking. It is safe and used for fetching information.

Q11. What is a POST Request in API testing?
POST Request is used to send new data to the server and create a new resource. Example: Creating a new booking using POST /booking with firstname, lastname, totalprice, and dates. The data is sent in the request body in JSON format.

## Task 7: API Authentication & Network Interception

Q12. What is a Bearer Token used for in API Authentication?
Bearer Token is a security token used to prove the identity of the user and allow access to protected APIs. It is sent in the Authorization header like "Authorization: Bearer <token>". Without a valid token, the server will not allow access to secure APIs.

Q13. What is the purpose of page.route() in Playwright?
page.route() in Playwright is used to intercept network requests and responses during testing. It is used to mock API responses, modify requests, block unwanted requests, and test how the application behaves with different API data without depending on the real server.

## Task 8: AI & Prompt Engineering

Q14. What is Prompt Engineering?
Prompt Engineering is the technique of writing clear, specific, and correct instructions to AI tools like ChatGPT or Copilot to get the best and most accurate output. A good prompt includes context, task, and expected output format. Better prompt gives better result.

Q15. Why should AI-generated test code be reviewed before use?
AI-generated test code should be reviewed because AI can make mistakes like wrong locators, wrong logic, or missing validations. Review ensures the code is correct, follows project standards, and is safe to run. Human review also helps to understand the code and avoid future errors.

## Task 9: AI-Assisted Automation

Q16. What is GitHub Copilot used for in Automation Testing?
GitHub Copilot is an AI-powered code assistant used to help developers write code faster. In automation testing, it is used to suggest test cases, generate Playwright code, complete functions, and fix errors automatically. It saves time and increases productivity.

Q17. What is MCP (Model Context Protocol)?
MCP (Model Context Protocol) is an open standard that helps AI tools connect with external tools and systems like databases, browsers, or APIs. It allows AI to get real-time data, access context, and perform actions. Example: AI can connect to Playwright using MCP to run tests and check results.