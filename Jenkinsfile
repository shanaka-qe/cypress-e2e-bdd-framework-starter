// Jenkins Pipeline Configuration
// Cypress E2E BDD Framework

pipeline {
    agent {
        docker {
            image 'cypress/browsers:node18.12.0-chrome107'
            args '-u root:root'
        }
    }

    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
        disableConcurrentBuilds()
        timeout(time: 1, unit: 'HOURS')
        timestamps()
    }

    environment {
        NODE_ENV = 'test'
        CYPRESS_HEADLESS = 'true'
        CI = 'true'
        PNPM_HOME = '/root/.local/share/pnpm'
    }

    stages {
        stage('Setup') {
            steps {
                echo 'Installing dependencies...'
                sh 'npm install -g pnpm'
                sh 'pnpm install --frozen-lockfile'
                sh 'pnpm cypress verify'
            }
        }

        stage('Lint') {
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                    changeRequest()
                }
            }
            steps {
                echo 'Running code quality checks...'
                sh 'pnpm lint'
                sh 'pnpm type-check'
            }
        }

        stage('Smoke Tests') {
            when {
                changeRequest()
            }
            steps {
                echo 'Running smoke tests...'
                sh 'pnpm test:smoke'
            }
            post {
                always {
                    publishHTML([
                        allowMissing: false,
                        alwaysLinkToLastBuild: true,
                        keepAll: true,
                        reportDir: 'reports/cypress',
                        reportFiles: 'index.html',
                        reportName: 'Smoke Test Report'
                    ])
                    junit 'reports/**/*.xml'
                }
            }
        }

        stage('Parallel Tests') {
            when {
                branch 'main'
            }
            parallel {
                stage('WebApp UI Tests') {
                    steps {
                        echo 'Running WebApp UI tests...'
                        sh 'pnpm test:webapp:ui'
                    }
                }
                stage('WebApp API Tests') {
                    steps {
                        echo 'Running WebApp API tests...'
                        sh 'pnpm test:webapp:api'
                    }
                }
                stage('AdminApp UI Tests') {
                    steps {
                        echo 'Running AdminApp UI tests...'
                        sh 'pnpm test:adminapp:ui || true'
                    }
                }
                stage('BDD Tests') {
                    steps {
                        echo 'Running BDD feature tests...'
                        sh 'pnpm test:bdd'
                    }
                }
            }
            post {
                always {
                    publishHTML([
                        allowMissing: false,
                        alwaysLinkToLastBuild: true,
                        keepAll: true,
                        reportDir: 'reports/cypress',
                        reportFiles: 'index.html',
                        reportName: 'Full Test Report'
                    ])
                }
            }
        }

        stage('Cross-Browser Tests') {
            when {
                branch 'main'
            }
            matrix {
                axes {
                    axis {
                        name 'BROWSER'
                        values 'chrome', 'firefox', 'edge'
                    }
                }
                stages {
                    stage('Browser Test') {
                        steps {
                            echo "Running tests on ${BROWSER}..."
                            sh "CYPRESS_BROWSER=${BROWSER} pnpm test:smoke"
                        }
                    }
                }
            }
        }

        stage('Generate Allure Report') {
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                echo 'Generating Allure report...'
                sh '''
                    if [ -d "allure-results" ]; then
                        pnpm allure:generate
                    else
                        echo "No Allure results found"
                    fi
                '''
            }
            post {
                always {
                    publishHTML([
                        allowMissing: true,
                        alwaysLinkToLastBuild: true,
                        keepAll: true,
                        reportDir: 'allure-report',
                        reportFiles: 'index.html',
                        reportName: 'Allure Report'
                    ])
                }
            }
        }
    }

    post {
        always {
            echo 'Archiving test artifacts...'
            archiveArtifacts artifacts: 'reports/**/*', allowEmptyArchive: true
            archiveArtifacts artifacts: 'cypress/screenshots/**/*', allowEmptyArchive: true
            archiveArtifacts artifacts: 'cypress/videos/**/*', allowEmptyArchive: true
            archiveArtifacts artifacts: 'allure-results/**/*', allowEmptyArchive: true
            archiveArtifacts artifacts: 'allure-report/**/*', allowEmptyArchive: true
            
            // Clean up workspace
            cleanWs()
        }
        failure {
            echo 'Pipeline failed! Sending notifications...'
            // Add notification logic here (email, Slack, etc.)
        }
        success {
            echo 'Pipeline succeeded!'
        }
        unstable {
            echo 'Pipeline is unstable!'
        }
    }
}

