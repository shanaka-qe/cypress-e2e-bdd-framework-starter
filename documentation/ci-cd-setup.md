# CI/CD Setup Guide

## Overview

The framework includes pre-configured CI/CD pipelines for:
- **CircleCI**
- **GitHub Actions**
- **Jenkins**

## GitHub Actions (Recommended)

### Workflows Included

1. **pr-tests.yml** - Pull request tests
2. **main-tests.yml** - Main branch comprehensive tests
3. **scheduled-tests.yml** - Daily regression tests
4. **dependency-update.yml** - Weekly dependency updates

### Setup Steps

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter.git
   git push -u origin main
   ```

2. **Workflows automatically run** on push/PR

3. **Configure Secrets** (optional):
   - Go to Repository Settings → Secrets → Actions
   - Add secrets for test environments:
     - `STAGING_WEBAPP_BASE_URL`
     - `STAGING_ADMIN_BASE_URL`
     - `PROD_WEBAPP_BASE_URL`

### Viewing Results

- Navigate to **Actions** tab in your repository
- Click on any workflow run
- View test results, logs, and artifacts

### Allure Reports

Allure reports are automatically generated and deployed to GitHub Pages:

1. Enable GitHub Pages in repository settings
2. Set source to `gh-pages` branch
3. Access reports at: `https://shanaka-qe.github.io/cypress-e2e-bdd-framework-starter/`

## CircleCI

### Setup Steps

1. **Sign up** at [circleci.com](https://circleci.com)

2. **Connect Repository**:
   - Click "Set Up Project"
   - Select your repository
   - CircleCI will detect `.circleci/config.yml`

3. **Configure Environment Variables**:
   - Go to Project Settings → Environment Variables
   - Add required variables:
     ```
     WEBAPP_BASE_URL
     ADMIN_BASE_URL
     MCP_BASE_URL
     ```

4. **Run Pipeline**:
   - Push to repository
   - CircleCI automatically runs tests

### Workflows

- **test-workflow**: Runs on every push
- **nightly-tests**: Scheduled daily at 2 AM UTC

### Viewing Results

- Go to CircleCI dashboard
- Click on your project
- View workflow results and artifacts

## Jenkins

### Prerequisites

- Jenkins server with Docker support
- Cypress Docker image or Node.js installed

### Setup Steps

1. **Create New Pipeline**:
   - New Item → Pipeline
   - Enter project name

2. **Configure Pipeline**:
   - Pipeline Definition: Pipeline script from SCM
   - SCM: Git
   - Repository URL: Your repository URL
   - Script Path: `Jenkinsfile`

3. **Environment Variables**:
   - Manage Jenkins → Configure System
   - Add environment variables or use Jenkins credentials

4. **Install Required Plugins**:
   - HTML Publisher
   - JUnit
   - Allure

### Running Tests

- **Manual**: Click "Build Now"
- **Automatic**: Configure webhook in repository settings

### Matrix Builds

The Jenkinsfile includes matrix builds for cross-browser testing:

```groovy
matrix {
    axes {
        axis {
            name 'BROWSER'
            values 'chrome', 'firefox', 'edge'
        }
    }
}
```

## Docker Support

### Running Tests in Docker

```bash
# Build image
docker build -t cypress-tests .

# Run tests
docker run -e NODE_ENV=test cypress-tests pnpm test:smoke
```

### Docker Compose

```yaml
version: '3.8'
services:
  cypress:
    image: cypress/included:13.16.1
    working_dir: /e2e
    volumes:
      - ./:/e2e
    environment:
      - NODE_ENV=test
    command: pnpm test:smoke
```

## Environment-Specific Testing

### Development

```bash
NODE_ENV=development pnpm test
```

### Staging

```bash
NODE_ENV=staging pnpm staging:test
```

### Production

```bash
NODE_ENV=production pnpm test
```

## Parallel Execution

### CircleCI

```yaml
parallelism: 4
```

### GitHub Actions

```yaml
strategy:
  matrix:
    containers: [1, 2, 3, 4]
```

### Jenkins

```groovy
parallel {
    stage('WebApp') { ... }
    stage('AdminApp') { ... }
}
```

## Test Reporting

### Artifacts

All CI/CD pipelines store:
- Test results
- Screenshots (on failure)
- Videos (on failure)
- Allure results

### Retention

- **GitHub Actions**: 7 days (smoke), 30 days (full)
- **CircleCI**: Configurable in project settings
- **Jenkins**: Configured in Jenkinsfile

## Notifications

### GitHub Actions

Automatic notifications via GitHub:
- PR checks
- Email notifications (if enabled)
- Status badges

### CircleCI

Configure in Project Settings → Notifications:
- Email
- Slack
- Webhook

### Jenkins

Add notification steps in Jenkinsfile:

```groovy
post {
    failure {
        mail to: 'team@example.com',
             subject: "Pipeline Failed: ${env.JOB_NAME}",
             body: "Build failed: ${env.BUILD_URL}"
    }
}
```

## Best Practices

1. **Run smoke tests on every PR**
2. **Run full suite on main branch**
3. **Schedule regression tests nightly**
4. **Use parallel execution** for faster feedback
5. **Store test artifacts** for debugging
6. **Set up notifications** for failures
7. **Use environment variables** for sensitive data
8. **Tag Docker images** with version numbers
9. **Monitor test execution time**
10. **Clean up old artifacts** regularly

## Troubleshooting

### Tests Passing Locally but Failing in CI

1. **Check environment variables** are set correctly
2. **Verify application URLs** are accessible from CI
3. **Check timing issues** - CI might be slower
4. **Review CI logs** for specific errors

### Slow CI Execution

1. **Enable parallel execution**
2. **Use Docker layer caching**
3. **Optimize dependencies** installation
4. **Run smoke tests first**, full suite only on main

### Flaky Tests

1. **Add explicit waits** instead of fixed delays
2. **Use retry logic** (already configured)
3. **Improve selectors** stability
4. **Check for race conditions**

## Status Badges

### GitHub Actions

Add to README.md:

```markdown
![Tests](https://github.com/username/repo/workflows/Pull%20Request%20Tests/badge.svg)
```

### CircleCI

```markdown
[![CircleCI](https://circleci.com/gh/username/repo.svg?style=svg)](https://circleci.com/gh/username/repo)
```

### Jenkins

```markdown
[![Build Status](https://jenkins.example.com/buildStatus/icon?job=your-job)](https://jenkins.example.com/job/your-job/)
```

