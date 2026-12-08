
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
    }

    environment {
        DEPLOY_HOST = '57.154.243.19'
        DEPLOY_USER = 'deploy'
        DEPLOY_DIR = '/opt/tailwind-app'
        SSH_KEY = '/var/lib/jenkins/.ssh/id_ed25519'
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
                    rsync --version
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

        stage('Transfer Application to VM2') {
            steps {
                sh '''
                    rsync -az --delete \
                      --exclude='.git/' \
                      --exclude='node_modules/' \
                      --exclude='.next/cache/' \
                      -e "ssh -i ${SSH_KEY} -o BatchMode=yes -o StrictHostKeyChecking=accept-new" \
                      ./ ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_DIR}/
                '''
            }
        }

        stage('Install Production Dependencies on VM2') {
            steps {
                sh '''
                    ssh -i ${SSH_KEY} \
                    -o BatchMode=yes \
                    ${DEPLOY_USER}@${DEPLOY_HOST} \
                    "cd ${DEPLOY_DIR} && /usr/bin/pnpm install --prod --frozen-lockfile"
                '''
            }
        }

        stage('Restart Application on VM2') {
            steps {
                sh '''
                    ssh -i ${SSH_KEY} \
                    ${DEPLOY_USER}@${DEPLOY_HOST} \
                    "sudo -n /usr/bin/systemctl restart tailwind-app"
                '''
            }
        }

        stage('Health Check on VM2') {
            steps {
                sh '''
                    ssh -i ${SSH_KEY} \
                    ${DEPLOY_USER}@${DEPLOY_HOST} '
                        for i in $(seq 1 15); do
                            if curl -fsS http://127.0.0.1:3000/ > /dev/null; then
                                echo "VM2 Application is running successfully!"
                                exit 0
                            fi
                            sleep 2
                        done

                        echo "VM2 Application health check failed!"
                        sudo journalctl -u tailwind-app -n 50 --no-pager
                        exit 1
                    '
                '''
            }
        }
    }

    post {
        success {
            echo 'Application successfully deployed to VM2!'
        }

        failure {
            echo 'Deployment failed. Check Jenkins Console Output.'
        }
    }
}
