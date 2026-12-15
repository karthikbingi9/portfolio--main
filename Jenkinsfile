pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
        timeout(time: 15, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timestamps()
    }

    parameters {
        booleanParam(
            name: 'BUILD_DOCKER',
            defaultValue: false,
            description: 'Build production Docker image after verification stages pass'
        )
        booleanParam(
            name: 'DEPLOY_STATIC_NGINX',
            defaultValue: false,
            description: 'Copy static dist/ build into Nginx web root (/var/www/karthikbingi.com)'
        )
    }

    environment {
        CI = 'true'
        IMAGE_NAME = 'karthikbingi/portfolio'
        NGINX_WEB_ROOT = '/var/www/karthikbingi.com'
        HEALTH_URL = 'http://127.0.0.1:3000/health'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git rev-parse --short HEAD'
            }
        }

        stage('Check Environment') {
            steps {
                sh '''
                    node --version
                    npm --version
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci --no-audit --no-fund'
            }
        }

        stage('Typecheck') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Unit Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Production Build') {
            steps {
                sh 'npm run build'
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }

        stage('Build Docker Image') {
            when {
                expression { params.BUILD_DOCKER }
            }
            steps {
                sh 'docker build -t "${IMAGE_NAME}:${BUILD_NUMBER}" -t "${IMAGE_NAME}:latest" .'
            }
        }

        stage('Deploy Static to Nginx') {
            when {
                expression { params.DEPLOY_STATIC_NGINX }
            }
            steps {
                sh '''
                    mkdir -p "${NGINX_WEB_ROOT}"
                    rsync -av --delete dist/ "${NGINX_WEB_ROOT}/"
                '''
            }
        }
    }

    post {
        success {
            echo 'Pipeline succeeded: typecheck, unit tests, and production build verified.'
        }
        failure {
            echo 'Pipeline failed. Review the console output of the failed stage.'
        }
    }
}
