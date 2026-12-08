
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

        stage('Deploy to Kubernetes') {
            steps {
                echo 'Deploying application to Kubernetes...'

                sh '''
                    kubectl apply -f k8s/ecom-frontend.yaml

                    kubectl set image deployment/ecom-frontend \
                    ecom-frontend=ahmed3ashour/ecom-frontend:$BUILD_NUMBER \
                    -n ecom-devops

                    kubectl set image deployment/ecom-backend \
                    ecom-backend=ahmed3ashour/ecom-backend:$BUILD_NUMBER \
                    -n ecom-devops

                    kubectl rollout status deployment/ecom-frontend \
                    -n ecom-devops --timeout=180s

                    kubectl rollout status deployment/ecom-backend \
                    -n ecom-devops --timeout=180s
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
