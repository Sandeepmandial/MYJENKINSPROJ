pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm packages...'
                sh 'npm install'
            }
        }

        stage('Build') {
            steps {
                echo 'Building the React app...'
                sh 'npm run build'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker MYimage...'
                sh 'docker build -t ecommerce-react-app .'
            }
        }

        stage('Docker Run') {
            steps {
                echo 'Running container...'
                sh 'docker run -d -p 80:80 --name ecommerce-react-app ecommerce-react-app'
            }
        }
    }

    post {
        always {
            echo 'Pipeline finished.'
        }
    }
}
