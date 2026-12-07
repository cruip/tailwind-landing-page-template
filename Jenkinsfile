
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
    }

    stages {

        stage('Git Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Check Environment') {
            steps {
                sh '''
                    node --version
                    /usr/bin/pnpm --version
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '/usr/bin/pnpm install --frozen-lockfile'
            }
        }

        stage('Build Application') {
            steps {
                sh '/usr/bin/pnpm build'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    sudo -n /usr/bin/systemctl restart tailwind-app

                    for i in $(seq 1 15); do
                        if curl -fsS http://127.0.0.1:3000/ > /dev/null; then
                            echo "Deployment successful!"
                            exit 0
                        fi
                        sleep 2
                    done

                    echo "Application health check failed!"
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo 'Application deployed successfully!'
        }

        failure {
            echo 'Deployment failed. Check Console Output.'
        }
    }
}
