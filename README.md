
# AWS Cloud Portfolio & Generative AI Career Assistant

A secure, scalable, serverless professional portfolio website hosted on Amazon Web Services (AWS), featuring a custom domain, automated CI/CD deployment and an integrated Generative AI Career Assistant powered by Amazon Bedrock.

## Live Website

🌐 [https://kelvinonyeogu.com](https://kelvinonyeogu.com)

---

## Project Overview

This project demonstrates the design, deployment, security and automation of a cloud-native professional portfolio using AWS services.

The platform combines static website hosting, DNS management, content delivery, serverless computing, Generative AI, API security and automated infrastructure deployment workflows.

The website includes:

- Professional profile
- Technical skills and expertise
- AWS certifications
- Cloud engineering projects
- Downloadable CV
- GitHub and LinkedIn integration
- Interactive AI Career Assistant
- Mobile-responsive interface
- Custom domain with HTTPS encryption

---

## Key Features

### Secure Cloud Hosting

- Private Amazon S3 bucket for website hosting.
- Amazon CloudFront for global content delivery.
- Origin Access Control (OAC) to secure access to S3.
- HTTPS encryption using AWS Certificate Manager.
- Custom domain management using Amazon Route 53.
- AWS WAF protection at the CloudFront distribution.

### Generative AI Career Assistant

Designed and integrated a serverless AI-powered chatbot that enables visitors and recruiters to explore my professional experience, technical skills, qualifications and AWS projects.

The assistant retrieves professional knowledge from a private S3 bucket and generates context-grounded responses using Amazon Bedrock.

Features include:

- Amazon Nova Micro LLM integration.
- Prompt engineering and context grounding.
- CV-based professional knowledge retrieval.
- Suggested recruiter questions.
- Interactive and responsive chatbot interface.
- Animated response indicators.
- Secure API communication.
- Input validation and duplicate submission prevention.
- Daily request limits for cost management.
- Graceful API error handling.

### CI/CD Automation

Implemented an automated deployment pipeline using GitHub Actions.

- Automatically triggers deployments when changes are pushed to the main branch.
- Uses IAM OpenID Connect (OIDC) for secure AWS authentication.
- Eliminates the requirement for long-lived AWS access keys in GitHub.
- Synchronises updated website files to Amazon S3.
- Creates CloudFront cache invalidations after deployment.
- Supports repeatable and consistent website releases.

---

## AWS Services Used

| AWS Service | Purpose |
|---|---|
| Amazon S3 | Private website hosting and AI knowledge storage |
| Amazon CloudFront | Global content delivery and secure API routing |
| Amazon Route 53 | Custom domain registration and DNS management |
| AWS Certificate Manager | SSL/TLS certificate management |
| Amazon API Gateway | Serverless HTTP API endpoint |
| AWS Lambda | Backend processing and API authorisation |
| Amazon Bedrock | Generative AI inference |
| Amazon Nova Micro | Large language model |
| Amazon DynamoDB | Daily AI request tracking and usage limits |
| AWS IAM | Access control and least-privilege permissions |
| AWS WAF | Web application protection |
| Amazon CloudWatch | Lambda logging and operational monitoring |
| AWS Budgets | Cloud expenditure monitoring |
| Origin Access Control | Secure CloudFront access to private S3 |

---

## System Architecture
![AWS Cloud Portfolio and Generative AI Architecture](architecture/aws-portfolio-architecture.png)
```text
                    Website Visitors
                           |
                         HTTPS
                           |
                   Amazon Route 53
                           |
                  kelvinonyeogu.com
                           |
                  Amazon CloudFront
                     ACM + AWS WAF
                           |
              +------------+------------+
              |                         |
        Website Requests           AI Requests
              |                       /chat
      Origin Access Control             |
              |                   API Gateway
       Private Amazon S3                |
              |                  Lambda Authorizer
      HTML, CSS, JavaScript             |
       Images and CV PDF          Backend Lambda
                                        |
                       +----------------+----------------+
                       |                |                |
                 Amazon Bedrock     Private S3       DynamoDB
                       |                |                |
                  Nova Micro      CV and Project    Daily Usage
                       |            Knowledge          Limits
                   AI Response
```

---

## CI/CD Deployment Architecture

```text
Developer
    |
VS Code
    |
Git Commit and Push
    |
GitHub Repository
    |
GitHub Actions
    |
IAM OIDC Authentication
    |
Amazon S3 Synchronisation
    |
CloudFront Cache Invalidation
    |
Live Portfolio Website
```

---

## Security Implementation

The project implements multiple layers of cloud security:

- Private S3 buckets with public access blocked.
- CloudFront Origin Access Control.
- SSL/TLS encryption for website traffic.
- IAM least-privilege access policies.
- GitHub Actions authentication through IAM OIDC.
- API Gateway Lambda authorisation.
- CloudFront origin verification using a private custom header.
- Backend secret verification.
- AWS WAF protection.
- Server-side request validation.
- DynamoDB-backed daily AI request limits.
- Restricted access to professional knowledge files.
- No AWS credentials or backend secrets exposed in frontend JavaScript.

The AI endpoint is designed to reject requests that bypass the authorised CloudFront origin configuration.

---

## Generative AI Knowledge Architecture

The AI Career Assistant uses professional information stored in a private Amazon S3 bucket, including:

- Professional CV
- Employment history
- AWS cloud projects
- Technical skills
- Professional certifications
- Academic qualifications
- Technical case studies
- AWS mentorship experience
- Professional profile links

AWS Lambda retrieves the relevant knowledge collection and supplies it as context to Amazon Bedrock.

The assistant is instructed to generate responses grounded in the supplied professional information rather than inventing qualifications or employment experience.

---

## Cost Management

Implemented cost-control mechanisms to support sustainable operation of the serverless platform.

- AWS Budgets expenditure monitoring.
- DynamoDB-backed daily AI request limits.
- Maximum input and output token controls.
- Lightweight Amazon Nova Micro language model.
- Serverless, consumption-based backend architecture.
- Temporary caching of professional knowledge within warm Lambda execution environments.
- Prevention of concurrent duplicate chatbot submissions.

---

## Technologies Used

### Cloud Infrastructure

- Amazon Web Services (AWS)
- Serverless Architecture
- Content Delivery Networks
- DNS and HTTPS
- Cloud Security
- Identity and Access Management

### Artificial Intelligence

- Generative AI
- Amazon Bedrock
- Amazon Nova Micro
- Large Language Models (LLMs)
- Prompt Engineering
- Context Grounding
- AI Chatbot Development

### Programming and Development

- Python
- JavaScript
- HTML5
- CSS3
- JSON
- REST and HTTP APIs

### DevOps and Automation

- Git
- GitHub
- GitHub Actions
- IAM OIDC
- AWS CLI
- CI/CD Pipelines
- Automated Cloud Deployment

---

## Skills Demonstrated

- AWS Solutions Architecture
- Cloud Infrastructure Engineering
- Serverless Application Development
- Generative AI Integration
- Large Language Model Integration
- Prompt Engineering
- Secure API Development
- API Authentication and Authorisation
- Cloud Security and IAM
- DNS Configuration and Management
- SSL/TLS Certificate Management
- CI/CD Automation
- Cloud Monitoring and Logging
- Cloud Cost Optimisation
- Frontend Development
- Technical Troubleshooting
- Root Cause Analysis
- Git Version Control

---

## Project Status

| Feature | Status |
|---|---|
| Private S3 website hosting | Completed |
| CloudFront content delivery | Completed |
| Origin Access Control | Completed |
| Custom domain configuration | Completed |
| Route 53 DNS management | Completed |
| ACM HTTPS certificate | Completed |
| GitHub Actions CI/CD | Completed |
| IAM OIDC authentication | Completed |
| Amazon Bedrock integration | Completed |
| Serverless AI chatbot | Completed |
| Private S3 knowledge integration | Completed |
| API Gateway and Lambda authorisation | Completed |
| DynamoDB usage controls | Completed |
| AWS WAF configuration | Implemented |
| AWS Budgets | Completed |
| CloudWatch logging | Implemented |
| Responsive chatbot interface | Completed |

---

## Future Improvements

- Infrastructure as Code using Terraform.
- Amazon Bedrock Knowledge Bases and vector-based retrieval.
- AI conversation memory.
- AI agent tool calling.
- Advanced CloudWatch dashboards and alarms.
- Automated infrastructure and application testing.
- Enhanced API threat detection and monitoring.
- Improved chatbot response analytics.
- Additional AI-powered portfolio capabilities.

---

## Author

**Kelvin Ebuka Onyeogu**

AWS Certified Solutions Architect – Associate

Cloud Infrastructure | Technical Support | Networking | Generative AI | DevOps

### Professional Links

- Portfolio: [kelvinonyeogu.com](https://kelvinonyeogu.com)
- LinkedIn: [Kelvin Onyeogu](https://www.linkedin.com/in/ebuka-kelvin-onyeogu)
- GitHub: [kelvinkabe](https://github.com/kelvinkabe)

---

Designed, developed and deployed on Amazon Web Services.
