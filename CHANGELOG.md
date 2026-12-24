## [unreleased]

### 🚀 Features

- Add project_name input to deploy workflow for Lambda

### 🐛 Bug Fixes

- Update deploy workflow to use project_name input and improve naming conventions
- Ensure newline at end of package-lock.json
- Correct API URL in App.js and remove unnecessary whitespace in App.css

### 🧪 Testing

- Update App.test.js to verify Cloud Dictionary heading and search controls
## [Rel-003-20261224181848] - 2026-12-24

### 🐛 Bug Fixes

- Update deploy workflow to load stack configuration and streamline deployment process

### 📚 Documentation

- Update CHANGELOG.md [skip ci]
## [Rel-002-20261224172004] - 2026-12-24

### 🚀 Features

- Add CloudFormation templates and configuration for AWS Cloud Dictionary application
- Add CI workflows for building, deploying, and deleting AWS resources; update README and remove semantic release scripts
- Implement DynamoDB loading workflow, add CSV processing script, and enhance CloudFormation templates for API Gateway integration
- *(front-end)* Initialize React app with basic structure and styles
- Enhance CloudFormation templates with Amplify and API custom domain configurations; update README for clarity
- Add boto3 dependency to requirements for AWS SDK integration
- Add KMSKeyArn reference for CloudWatch Logs in CloudFormation template
- Update API URL in App component for cloud dictionary integration
- Update CI workflows and README for improved deployment clarity
- Update CloudFormation template description for clarity on resources created
- Upgrade actions/checkout to v7.0.1 and update progress tracker

### 📚 Documentation

- Update CHANGELOG.md [skip ci]
- Update CHANGELOG.md [skip ci]

### ⚙️ Miscellaneous Tasks

- Remove package.json file and its dependencies
- Remove pending task to update DynamoDB CloudFormation template
