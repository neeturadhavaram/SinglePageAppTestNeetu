# FutureOS - React Single Page Application

A premium, futuristic dashboard application built with React, Vite, and TailwindCSS.

## 🚀 Getting Started Locally

Follow these instructions to run the project on your local machine.

### Prerequisites

- **Node.js**: v18 or higher
- **npm**: v9 or higher

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd future-os
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

4.  Open your browser to `http://localhost:5173` to view the app.

---

## 🛠️ Build and Deployment

### Manual Build

To create a production build manually:

```bash
npm run build
```

The output will be in the `dist/` directory, ready for implementation.

### 🔄 CI/CD with Jenkins & AWS S3

This project includes a `Jenkinsfile` for automated building and deployment to AWS S3.

#### Jenkins Pipeline Overview

The pipeline consists of the following stages:
1.  **Checkout**: Pulls the latest code from the repository.
2.  **Install Dependencies**: Runs `npm install`.
3.  **Build**: Runs `npm run build` to generate the static files.
4.  **Deploy to S3**: Syncs the `dist/` folder to a specified S3 bucket.

#### Jenkins Configuration

1.  **NodeJS Tool**: Ensure a NodeJS installation is configured in **Global Tool Configuration** with the name `'NodeJS'`.
2.  **AWS Credentials**: Add your AWS Access Key and Secret Key to Jenkins Credentials with the ID `'aws-s3-deploy-creds'`.
3.  **Environment Variables**: Update the `environment` block in `Jenkinsfile` with your specific values:
    - `S3_BUCKET`: Your target S3 bucket name.
    - `AWS_REGION`: Your target AWS region.

#### S3 Bucket Setup

Ensure your S3 bucket is configured for static website hosting if you intend to serve it directly:
1.  **Enable Static Website Hosting** in S3 bucket properties.
2.  **Bucket Policy**: Ensure the bucket policy allows `s3:GetObject` for public access if required.

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name/*"
        }
    ]
}
```
