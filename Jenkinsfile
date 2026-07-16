pipeline {
    agent any

    stages {

        stage('Clone Repository') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t photography-portfolio .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker stop portfolio || true'
                sh 'docker rm portfolio || true'
            }
        }

        stage('Run New Container') {
            steps {
                sh 'docker run -d -p 80:80 --name portfolio photography-portfolio'
            }
        }
    }
}