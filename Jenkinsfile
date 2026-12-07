pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Build Frontend') {
            steps {
                echo 'Building frontend Docker image...'
                sh 'docker build -t ahmed3ashour/ecom-frontend:$BUILD_NUMBER .'
            }
        }

        stage('Push Frontend') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'docker-hub-token', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh 'echo $PASS | docker login -u $USER --password-stdin'
                    sh 'docker push ahmed3ashour/ecom-frontend:$BUILD_NUMBER'
                }
            }
        }  


        stage('Build Backend') {
            steps {
                echo 'Building backend Docker image...'
                sh 'docker build -t ahmed3ashour/ecom-backend:$BUILD_NUMBER .'
            }
        }

         stage('Push Backend') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'docker-hub-token', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh 'echo $PASS | docker login -u $USER --password-stdin'
                    sh 'docker push ahmed3ashour/ecom-backend:$BUILD_NUMBER'
                }
            }
        }  

        stage('Deploy') {
            steps {
                echo 'Deploying application...'
                sh 'docker compose -p ecom-devops up -d --no-build'
            }
        }
    }
}
