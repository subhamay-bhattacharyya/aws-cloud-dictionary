# Serverless Cloud Dictionary Application

<!-- Row 1: Status - Most Important -->
[![Release](https://img.shields.io/github/v/release/subhamay-bhattacharyya/aws-cloud-dictionary?label=Release)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary/releases)&nbsp;[![Release Workflow](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary/actions/workflows/ci.yaml/badge.svg)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary/actions/workflows/ci.yaml)&nbsp;[![Issues](https://img.shields.io/github/issues/subhamay-bhattacharyya/aws-cloud-dictionary)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary/issues)&nbsp;[![Last Commit](https://img.shields.io/github/last-commit/subhamay-bhattacharyya/aws-cloud-dictionary)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary/commits)

<!-- Row 2: Code Quality -->
[![Top Language](https://img.shields.io/badge/Languages-Python%20%7C%20YAML-blue)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary)&nbsp;[![Commits](https://img.shields.io/github/commit-activity/t/subhamay-bhattacharyya/aws-cloud-dictionary)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary/commits)

<!-- Row 3: Tech Stack -->
[![CloudFormation](https://img.shields.io/badge/CloudFormation-IaC-orange?logo=amazonaws&logoColor=white)](https://aws.amazon.com/cloudformation/)&nbsp;[![Built with Claude Code](https://img.shields.io/badge/Built_with-Claude_Code-D97757?logo=anthropic&logoColor=white)](https://claude.ai/)

<!-- Row 4: Repository Info -->
[![Files](https://img.shields.io/github/directory-file-count/subhamay-bhattacharyya/aws-cloud-dictionary)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary)&nbsp;[![Repo Size](https://img.shields.io/github/repo-size/subhamay-bhattacharyya/aws-cloud-dictionary)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary)&nbsp;[![Release Date](https://img.shields.io/github/release-date/subhamay-bhattacharyya/aws-cloud-dictionary)](https://github.com/subhamay-bhattacharyya/aws-cloud-dictionary/releases)

<!-- Row 5: Custom Metrics -->
[![Custom Endpoint](https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/bsubhamay/2b5a4fdfb21ee8a8d260022965929242/raw/aws-cloud-dictionary.json)](https://gist.github.com/subhamay-bhattacharyya/2b5a4fdfb21ee8a8d260022965929242)

A serverless web app for looking up AWS and cloud terms and their definitions, built entirely with CloudFormation nested stacks and deployed through GitHub Actions.

---

## Overview

The Cloud Dictionary lets a user search for a cloud or AWS term and read its definition. A React front end sends the search to an Amazon API Gateway endpoint. API Gateway invokes a Python AWS Lambda function, which looks the term up in an Amazon DynamoDB table and returns the definition.

The AWS terms are stored as a CSV file (`seed-data/aws-terms.csv`, with `term` and `definition` columns) of about 100 terms. The Load items into DynamoDB GitHub Actions workflow reads this CSV and loads each term into the DynamoDB table. All infrastructure is defined in CloudFormation as nested stacks, so each environment is built from the same templates with different parameters.

---

## Architecture

``` mermaid
flowchart LR
    User["👤 User"] -->|Searches a term| Web

    subgraph Client["Front end"]
        Web["⚛️ React app"]
    end

    subgraph AWS["AWS Cloud"]
        API["🌐 Amazon API Gateway<br/>GET /get-definition"]
        Lambda["⚙️ AWS Lambda"]
        DynamoDB["💾 Amazon DynamoDB"]
        Logs["📝 Amazon CloudWatch Logs"]

        API -->|"3. Invoke"| Lambda
        Lambda -->|"4. Look up term"| DynamoDB
        DynamoDB -->|"5. Definition"| Lambda
        Lambda -->|"6. Write logs"| Logs
    end

    subgraph CI["GitHub Actions"]
        Seed["📄 seed-data CSV"]
    end

    Web -->|"2. GET ?term="| API
    Lambda -->|"7. JSON response"| API
    API -->|"8. JSON"| Web
    Seed -->|"Load once per environment"| DynamoDB

    style User fill:#e1f5ff
    style Web fill:#e1f5ff
    style API fill:#fff3e0
    style Lambda fill:#f3e5f5
    style DynamoDB fill:#e8f5e9
    style Logs fill:#fce4ec
    style Seed fill:#eeeeee
```

### Live Site

The Cloud Dictionary is deployed and available at [https://cloud-dictionary.aws-projects.space/](https://cloud-dictionary.aws-projects.space/).

### Steps

1. **Load (once per environment):** the Load items into DynamoDB workflow reads the AWS terms CSV (`seed-data/aws-terms.csv`) and writes each term into the DynamoDB table.
2. **Search:** the user types a term in the React app, which sends `GET <API URL>/get-definition?term=<term>`.
3. **Invoke:** API Gateway passes the request to the Lambda function.
4. **Look up:** Lambda reads the term from the DynamoDB table.
5. **Result:** DynamoDB returns the stored definition to Lambda.
6. **Log:** Lambda writes request and error details to CloudWatch Logs.
7. **Respond:** Lambda returns a JSON response to API Gateway. The status is `200` with the term and definition, `404` if the term is not found, or `400` if `term` is missing.
8. **Display:** the React app shows the definition to the user.

---

## Features & Status

| Component | Purpose | Status |
| --- | --- | --- |
| **API Gateway REST API** | Exposes `GET /get-definition?term=` to the front end | ✅ Complete |
| **Lambda Function** | Looks up a term in DynamoDB and returns `200`, `400`, `404`, or `500` | ✅ Complete |
| **DynamoDB Table** | Stores terms and definitions; point-in-time recovery is configurable | ✅ Complete |
| **Seed Data** | About 100 AWS terms stored as CSV (`term,definition`) in `seed-data/aws-terms.csv` | ✅ Complete |
| **Data Loader Workflow** | Reads the AWS terms CSV and batch-writes them into DynamoDB from GitHub Actions | ✅ Complete |
| **CloudWatch Log Group** | Stores Lambda logs, with optional KMS key | ✅ Complete |
| **IAM Roles & Policies** | Lambda execution role and cross-service permissions | ✅ Complete |
| **CloudFormation Stack** | Root template with nested stacks, deployed by the CI Build workflow | ✅ Complete |
| **React Front End** | Search page in `front-end/` | ✅ Complete |
| **Lambda Deploy Workflow** | Build and deploy step for the Lambda function | ✅ Complete |
| **Frontend Hosting (Amplify)** | Hosts the React app | ✅ Complete |

---

## Project Structure

``` text
.
├── .claude/
│   └── .skills/                     # Project skills and skills index
├── .devcontainer/
│   └── devcontainer.json            # Dev container setup
├── .env/
│   └── environments.yaml            # GitHub environments and AWS regions
├── .github/
│   ├── workflows/
│   │   ├── ci.yaml                  # CI Build: validates and deploys the root CloudFormation stack
│   │   ├── claude.yaml              # Claude Code integration
│   │   ├── claude-code-review.yaml  # Claude Code review
│   │   ├── create-branch.yaml       # Issue-based branch automation
│   │   ├── delete.yaml              # Delete the CloudFormation stack
│   │   ├── deploy.yaml              # Lambda build and deploy (same as deploy-lambda.yaml)
│   │   ├── deploy-frontend-app.yaml # Build the React app and deploy to Amplify
│   │   ├── deploy-lambda.yaml       # Lambda build and deploy
│   │   ├── dynamodb-load.yaml       # Batch-write the seed CSV into DynamoDB
│   │   ├── notify.yaml              # Notifications
│   │   └── setup-environments.yaml  # Create the GitHub environments
│   ├── ISSUE_TEMPLATE/              # Bug report and feature request templates
│   ├── CODEOWNERS                   # Repository ownership
│   ├── dependabot.yaml              # Dependency updates
│   └── PULL_REQUEST_TEMPLATE.md     # PR template
├── cloudformation/
│   ├── template.yaml                # Root CloudFormation stack (nested stacks)
│   ├── parameters.json              # Stack parameters
│   └── stack-config.json            # Stack name, template path, and parameter file path
├── front-end/
│   ├── public/                      # Static assets and index.html
│   ├── src/                         # React app (App.js contains the search page)
│   ├── package.json                 # npm scripts and dependencies
│   └── package-lock.json            # Locked dependency versions
├── lambda/
│   └── cloud-dictionary/
│       ├── index.py                 # Lambda handler (lambda.handler)
│       ├── requirements.txt         # Python dependencies
│       ├── structured_logging/      # Structured logging package
│       └── util/                    # DynamoDB helpers (get_item)
├── seed-data/
│   ├── aws-terms.csv                # Seed terms and definitions (term,definition)
│   └── csv_to_dynamodb_json.py      # CSV to DynamoDB loader
├── .gitattributes                   # Git attribute settings
├── .gitignore                       # Git ignore rules
├── CLAUDE.md                        # Project guidelines
├── CONTRIBUTING.md                  # Contribution guidelines
├── CHANGELOG.md                     # Version history
├── PROGRESS.md                      # Implementation tracking
├── CODE_OF_CONDUCT.md               # Code of conduct
├── LICENSE                          # MIT License
└── README.md                        # This file
```

---

## Key Features

### Infrastructure as Code

- Root CloudFormation stack (`cloudformation/template.yaml`) that creates the DynamoDB table, log group, IAM role, Lambda function, and API Gateway through nested stacks, each loaded from the templates bucket
- Parameter-driven configuration: environment, DynamoDB billing mode, point-in-time recovery, and optional KMS keys are all set in `cloudformation/parameters.json`
- Deterministic resource names built from parameters:
  - DynamoDB table: `<ProjectName>-<TableBaseName>-<AccountId>-<Environment>-<Region>`
  - Lambda function: `<ProjectName>-<LambdaBaseName>-<Environment>-<Region>`
- Consistent tags (`Environment`, `Project`, `Component`, `ManagedBy`) on every nested stack

### Security Best Practices

- Optional KMS encryption: `KmsKey` is passed to the DynamoDB stack, and `CWLogGroupKmsKey` encrypts the Lambda log group. Both are left empty by default, so no custom key is used unless you set one
- DynamoDB point-in-time recovery, enabled by default (`EnablePointInTimeRecovery`)
- Lambda execution role with DynamoDB read/write limited to the table ARN, write access to its own log group, and KMS permissions enabled
- AWS OIDC for deployments, so GitHub Actions uses short-lived credentials and no stored AWS keys
- The `DynamoDBTable` and `LambdaIAMRole` stacks use `DeletionPolicy: Delete`, so deleting the root stack also removes the table and role

### CI/CD & Automation

- GitHub Actions workflows for stack deployment, Lambda packaging and deployment, DynamoDB data loading, React build and Amplify deployment, and stack deletion
- AWS OIDC keyless authentication from each workflow to the deployment role
- CI Build workflow runs the shared CloudFormation build for the root stack on manual dispatch
- Changelog generation with git-cliff and a GitHub release created on pushes to `main`
- Conventional commit messages, as described in `CLAUDE.md`

---

## Deployment

Everything is deployed from GitHub Actions using AWS OIDC (no long-lived AWS keys). Run the workflows in the order below. Each one is started manually from the **Actions** tab with **Run workflow**.

| Order | Workflow (file) | Purpose |
| --- | --- | --- |
| 1 | Setup AWS Environments (`setup-environments.yaml`) | Creates the GitHub environments used by the other workflows |
| 2 | CI Build Workflow (`ci.yaml`) | Validates and deploys the root CloudFormation stack |
| 3 | Build and Deploy Lambda (`deploy-lambda.yaml`) | Packages the Lambda code and updates the function |
| 4 | Load items into DynamoDB (`dynamodb-load.yaml`) | Reads the AWS terms stored in the seed CSV (`seed-data/aws-terms.csv`) and batch-writes them into the DynamoDB table |
| 5 | Deploy Frontend (`deploy-frontend-app.yaml`) | Builds the React app and publishes it to Amplify |
| Teardown | Delete Stack (`delete.yaml`) | Deletes the CloudFormation stack (requires confirmation) |

### Step 0: Prerequisites

1. **AWS account and region.** The sandbox account and `us-east-1` are the values in `.env/environments.yaml`.
2. **GitHub OIDC provider in AWS.** Create the IAM OIDC identity provider for `token.actions.githubusercontent.com` in the account.
3. **IAM role for GitHub Actions.** Create a role that trusts this repository through OIDC. Its name goes into the `AWS_OIDC_ROLE_NAME` variable. The workflows assume `arn:aws:iam::<AWS_ACCOUNT_ID>:role/<AWS_OIDC_ROLE_NAME>`.
4. **S3 buckets.**
   - A bucket that holds the nested CloudFormation templates. The root template's `NestedStacksS3BucketName` parameter defaults to a bucket name, so change the default or override it in `cloudformation/parameters.json` if your bucket is different.
   - A bucket for Lambda packages. Its name goes into the `LAMBDA_PACKAGES_S3_BUCKET_NAME` variable.
5. **Repository secret.** Add a `GH_PAT` secret (a token with the scopes the setup workflow needs). The setup workflow passes it on.

### Step 1: Create the GitHub environments

1. Go to **Actions → Setup AWS Environments → Run workflow**.
2. Wait for the run to finish. It creates the environments listed in `.env/environments.yaml`: `ci` and `devl`.

### Step 2: Set the environment variables

For each GitHub environment (`ci`, `devl`, and any others you use), go to **Settings → Environments → \<environment\> → Environment variables** and add:

| Variable | Example | Used by |
| --- | --- | --- |
| `AWS_ACCOUNT_ID` | `123456789012` | All workflows |
| `AWS_REGION` | `us-east-1` | Lambda and DynamoDB workflows |
| `AWS_ENVIRONMENT` | `devl` | Lambda workflows (function name) |
| `AWS_OIDC_ROLE_NAME` | `github-actions-deploy` | All workflows |
| `LAMBDA_PACKAGES_S3_BUCKET_NAME` | `my-lambda-packages-bucket` | Lambda workflows |
| `PYTHON_VERSION` | `3.12` | Lambda and DynamoDB workflows |
| `NODE_VERSION` | `v26.15.1` | Frontend workflow |
| `BRANCH_NAME` | `main` (optional, default `main`) | Frontend workflow |
| `BUILD_DIR` | `build` or `dist` (optional, default `build`) | Frontend workflow |

Add **protection rules** (for example, required reviewers) to `devl` if you want a manual approval before each deployment.

### Step 3: Deploy the CloudFormation stack

1. Check `cloudformation/stack-config.json` (stack name, template path, parameter file) and `cloudformation/parameters.json` (`Environment`, `KmsKey`, `CiSuffix`).
2. Go to **Actions → CI Build Workflow → Run workflow**.
3. The workflow reads the stack config and deploys `cloudformation/template.yaml` as `aws-cloud-dictionary-stack`. It uses the `ci` environment.
4. When the run finishes, open the stack in the CloudFormation console and check that it is `CREATE_COMPLETE` or `UPDATE_COMPLETE`.

The stack creates the Lambda function, the DynamoDB table, the IAM roles, the CloudWatch log group, and the API Gateway REST API.

### Step 4: Deploy the Lambda function

1. Go to **Actions → Build and Deploy Lambda → Run workflow**.
2. Choose the target `environment` (for example `devl`).
3. The workflow reads the variables from that environment, builds the package, uploads it to the Lambda packages bucket, and updates the function. The function name is `<function-base-name>-<AWS_ENVIRONMENT>-<AWS_REGION>`.

> **Note:** `deploy-lambda.yaml` and `deploy.yaml` both point at `lambda/image-labels-processor`. That folder does not exist. The Cloud Dictionary code is in `lambda/cloud-dictionary/`, so update `functions_root` and the function base name before running this step.

### Step 5: Load the dictionary data into DynamoDB

1. Go to **Actions → Load items into DynamoDB → Run workflow**.
2. Set the inputs:

   | Input | Default | Notes |
   | --- | --- | --- |
   | `csv_path` | `seed-data/aws-terms.csv` | CSV with `term` and `definition` columns |
   | `project_name` | `proj-ztc` | Must match the table name created by the stack |
   | `table_base_name` | `cloud-definitions` | Must match the table name created by the stack |
   | `environment` | (choose one) | The same environment used in the previous steps |
   | `aws_region` | `us-east-1` | Region of the table |

3. The workflow builds the table name as `<project_name>-<table_base_name>-<account_id>-<environment>-<region>`. Check the **Summary** of the run to confirm the name. If it does not match the table in the `DynamoDBTableName` stack output, change the inputs and run it again.
4. The generated `items.json` is uploaded as the `dynamodb-items` artifact.

### Step 6: Deploy the frontend

1. Place the React app in `front-end/`. Set `BUILD_DIR` to `build` (Create React App) or `dist` (Vite).
2. Go to **Actions → Deploy Frontend → Run workflow**, then choose `environment` and `aws_region`.
3. The workflow runs `npm ci`, tests (if present), and `npm run build`. It then uploads the build to Amplify and waits for the job to succeed.
4. The job summary shows the stack, branch, and site URL.

> **Known gap:** the workflow reads the `AppId` and `SiteUrl` outputs from `aws-cloud-dictionary-stack`. The root template does not create an Amplify app or export these outputs yet, so this step will fail until an Amplify app is added to the stack (or the workflow is pointed at an existing app).

### Step 7: Verify the deployment

1. Open the stack in CloudFormation and copy the `ApiInvokeUrl` output.
2. Call the API. The GET method is at `/get-definition`:

   ```bash
   curl "<ApiInvokeUrl>/get-definition"
   ```

3. Check the Lambda function's CloudWatch logs for errors if the response is not what you expect.

### Teardown

1. Go to **Actions → Delete Stack → Run workflow**.
2. Choose the `environment`.
3. In `confirm-stack-name`, type the stack name from `cloudformation/stack-config.json` (`aws-cloud-dictionary-stack`). The workflow does nothing if the names do not match.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## Credits

This project is an implementation of Lucy Wang's **Zero to Cloud Intermediate AWS Cloud Projects: Complete Step-by-step Guide** project, **[Serverless Cloud Dictionary Application](https://learn.zerotocloud.co/courses/5-intermediate-aws-cloud-projects/lectures/60504303)**.

---

## License

MIT
