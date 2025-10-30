pipeline {
    // Uses the main Jenkins agent node, which is running on Windows.
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                // This step automatically uses your GitHub PAT credential
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm packages...'
                // CORRECTED: Use 'bat' for Windows shell commands
                bat 'npm install'
            }
        }

        stage('Build') {
            steps {
                echo 'Building the React app...'
                // CORRECTED: Use 'bat' for Windows shell commands
                bat 'npm run build'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker MYimage...'
                // CORRECTED: Use 'bat' for Windows shell commands
                // NOTE: Docker must be installed and running on the Jenkins agent machine.
                bat 'docker build -t ecommerce-react-app .'
            }
        }

        stage('Docker Run') {
            steps {
                echo 'Running container...'
                // CORRECTED: Use 'bat' for Windows shell commands
                bat 'docker run -d -p 80:80 --name ecommerce-react-app ecommerce-react-app'
            }
        }
    }

    post {
        always {
            echo 'Pipeline finished.'
        }
    }
}
