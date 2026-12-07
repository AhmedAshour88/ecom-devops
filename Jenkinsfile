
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
                sh '''
                    docker build \
                    -t ahmed3ashour/ecom-frontend:$BUILD_NUMBER \
                    -t ahmed3ashour/ecom-frontend:latest \
                    ./frontend
                '''
            }
        }

        stage('Push Frontend') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'docker-hub-token',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "$DOCKERHUB_TOKEN" | docker login \
                        -u "$DOCKERHUB_USER" --password-stdin

                        docker push ahmed3ashour/ecom-frontend:$BUILD_NUMBER
                        docker push ahmed3ashour/ecom-frontend:latest
                    '''
                }
            }
        }

        stage('Build Backend') {
            steps {
                echo 'Building backend Docker image...'
                sh '''
                    docker build \
                    -t ahmed3ashour/ecom-backend:$BUILD_NUMBER \
                    -t ahmed3ashour/ecom-backend:latest \
                    ./backend
                '''
            }
        }

        stage('Push Backend') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'docker-hub-token',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "$DOCKERHUB_TOKEN" | docker login \
                        -u "$DOCKERHUB_USER" --password-stdin

                        docker push ahmed3ashour/ecom-backend:$BUILD_NUMBER
                        docker push ahmed3ashour/ecom-backend:latest
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application from Docker Hub...'
        
                sh '''
                    IMAGE_TAG=$BUILD_NUMBER docker compose \
                        -p ecom-devops pull frontend backend
        
                    IMAGE_TAG=$BUILD_NUMBER docker compose \
                        -p ecom-devops up -d --no-build
                '''
            }
}
    }

    post {
        always {
            sh 'docker logout || true'
        }
    }
}
