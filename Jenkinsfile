pipeline {
    agent any

    environment {
        // AWS Credentials ID configured in Jenkins
        AWS_CREDS_ID = 'aws-s3-deploy-creds'
        // S3 Bucket Name
        S3_BUCKET = 'my-future-os-bucket'
        // AWS Region
        AWS_REGION = 'us-east-1'
    }

    tools {
        nodejs 'NodeJS' // Ensure NodeJS tool is configured in Jenkins Global Tool Configuration
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Deploy to S3') {
            steps {
                withCredentials([usernamePassword(credentialsId: "${AWS_CREDS_ID}", passwordVariable: 'AWS_SECRET_ACCESS_KEY', usernameVariable: 'AWS_ACCESS_KEY_ID')]) {
                    sh """
                        # Configure AWS CLI (optional if agent has IAM role)
                        export AWS_ACCESS_KEY_ID=$AWS_ACCESS_KEY_ID
                        export AWS_SECRET_ACCESS_KEY=$AWS_SECRET_ACCESS_KEY
                        export AWS_DEFAULT_REGION=$AWS_REGION

                        # Sync dist folder to S3 bucket
                        # --delete removes files in bucket that are not in dist
                        aws s3 sync ./dist s3://${S3_BUCKET} --delete --acl public-read
                    """
                }
            }
        }
    }

    post {
        success {
            echo "Build and Deployment to S3 Successful!"
        }
        failure {
            echo "Build or Deployment Failed."
        }
    }
}
