
# AWS Cloud Portfolio & Secure Generative AI Career Assistant

A secure, scalable, serverless professional portfolio hosted on Amazon Web Services (AWS), featuring a custom domain, automated CI/CD deployment and an integrated Generative AI Career Assistant powered by Amazon Bedrock.

The platform incorporates multi-layered cloud security, AI Guardrails, professional knowledge grounding, API authorisation and automated cost-control mechanisms.

## Live Website

🌐 [https://kelvinonyeogu.com](https://kelvinonyeogu.com)

---

## Project Overview

This project demonstrates the end-to-end design, implementation, deployment, security and operation of a cloud-native application using AWS services.

The platform combines:

- Cloud infrastructure engineering.
- Secure static website hosting.
- Serverless application development.
- Generative AI and large language model integration.
- AI security and responsible AI implementation.
- DNS and SSL/TLS certificate management.
- API authentication and authorisation.
- DevOps and automated CI/CD deployment.
- Operational monitoring and cost management.

The website enables recruiters and professional visitors to explore my career background, technical expertise, qualifications and cloud projects through an interactive AI Career Assistant.

---

## System Architecture

![AWS Cloud Portfolio and Generative AI Architecture](architecture/aws-portfolio-architecture.png)

### Architecture Overview

```text
                    Website Visitors
                           |
                     HTTPS / TLS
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
        Website Requests            AI Requests
              |                       /chat
      Origin Access Control             |
              |                   API Gateway
       Private Amazon S3                |
              |                  Lambda Authorizer
      HTML, CSS, JavaScript             |
       Images and CV PDF          Backend Lambda
                                        |
                              Python Input Validation
                                        |
                              DynamoDB Usage Control
                                        |
                              Bedrock Guardrails
                               Input Evaluation
                                        |
                       +----------------+----------------+
                       |                                 |
                 Amazon Bedrock                      Private S3
                       |                                 |
                  Nova Micro                       Professional
                       |                             Knowledge
                       |
                Bedrock Guardrails
                Output Evaluation
                       |
                Python Output Validation
                       |
                Approved AI Response
```

---

## Key Features

### 1. Secure Cloud Website Hosting

- Private Amazon S3 bucket for website hosting.
- Amazon CloudFront for global content delivery.
- Origin Access Control (OAC) for secure S3 access.
- HTTPS encryption using AWS Certificate Manager.
- Custom domain registration and DNS management using Amazon Route 53.
- AWS WAF protection at the CloudFront distribution.
- Mobile-responsive website and chatbot interface.
- Downloadable professional CV.
- GitHub and LinkedIn integration.

### 2. Generative AI Career Assistant

Designed and implemented a serverless AI-powered assistant that enables recruiters and visitors to explore my professional experience, qualifications, technical expertise and engineering projects.

The assistant uses Amazon Bedrock and the Amazon Nova Micro large language model to generate responses grounded in professional knowledge stored in a private Amazon S3 bucket.

Key capabilities include:

- Large language model integration.
- Prompt engineering.
- Professional knowledge grounding.
- CV-based question answering.
- Suggested recruiter questions.
- Professional and recruitment-focused responses.
- Responsive chatbot interface.
- Animated response indicators.
- Secure API communication.
- Input and output validation.
- Duplicate submission prevention.
- Standardised refusal responses.
- Daily AI request limits.
- Graceful API error handling.

### 3. Generative AI Security and Guardrails

Implemented a multi-layered AI security architecture to restrict the public AI Career Assistant to professional and recruitment-related enquiries.

Amazon Bedrock Guardrails provides additional input and output evaluation to reduce inappropriate responses, prompt manipulation and sensitive information disclosure.

Security capabilities include:

- Versioned Amazon Bedrock Guardrail configuration.
- Standard-tier content filtering.
- UK Guardrail inference profile.
- Prompt attack and prompt injection detection.
- Denied topic filtering.
- Sensitive information protection.
- Custom word and phrase filtering.
- Selective evaluation of visitor messages using guardContent.
- Python-based input validation.
- Python-based output validation.
- System prompt leakage mitigation.
- Standardised refusal responses.
- Restricted professional system instructions.
- IAM-controlled Guardrail access.
- CloudWatch security event logging.

The assistant is designed to refuse unrelated questions, unauthorised programming requests, confidential information requests and attempts to override its professional instructions.

### 4. Automated CI/CD Deployment

Implemented an automated deployment pipeline using GitHub Actions.

The pipeline:

- Automatically triggers when changes are pushed to the main branch.
- Authenticates to AWS using IAM OpenID Connect (OIDC).
- Avoids storing long-lived AWS access keys in GitHub.
- Synchronises updated website files to Amazon S3.
- Creates CloudFront cache invalidations.
- Supports repeatable and consistent application deployment.
- Maintains version-controlled frontend changes and documentation.

---

## AWS Services Used

| AWS Service | Purpose |
|---|---|
| Amazon S3 | Private website hosting and professional AI knowledge storage |
| Amazon CloudFront | Global content delivery and secure API routing |
| Amazon Route 53 | Custom domain registration and DNS management |
| AWS Certificate Manager | SSL/TLS certificate provisioning |
| Amazon API Gateway | Serverless HTTP API endpoint |
| AWS Lambda | Backend processing, validation and authorisation |
| Amazon Bedrock | Generative AI model integration |
| Amazon Nova Micro | Large language model inference |
| Amazon Bedrock Guardrails | AI safety, topic restrictions and prompt attack detection |
| Amazon DynamoDB | Daily AI request tracking and usage control |
| AWS IAM | Identity management and access permissions |
| AWS WAF | Web application protection |
| Amazon CloudWatch | Operational monitoring and security logging |
| AWS Budgets | Cloud expenditure monitoring |
| Origin Access Control | Secure CloudFront access to private S3 |

---

## Security Implementation

The platform follows a defence-in-depth security approach across infrastructure, application, API and Generative AI layers.

### Infrastructure Security

- Private Amazon S3 buckets.
- S3 public access restrictions.
- CloudFront Origin Access Control.
- HTTPS and SSL/TLS certificate management.
- IAM access policies.
- AWS WAF configuration.
- Secure DNS management.

### API Security

- API Gateway Lambda authorisation.
- CloudFront origin verification using a private custom header.
- Backend authentication validation.
- Restricted direct API access.
- Server-side request validation.
- Maximum request length enforcement.
- No AWS credentials or backend secrets exposed in frontend JavaScript.

### AI Security

- Amazon Bedrock Guardrails.
- Prompt engineering and professional scope restrictions.
- Prompt injection mitigation.
- Denied topic filtering.
- Sensitive information protection.
- Input and output validation.
- Internal instruction leakage mitigation.
- Standardised refusal responses.
- Restricted access to professional knowledge.
- DynamoDB-backed usage limits.

### DevOps Security

- GitHub Actions IAM OIDC authentication.
- Temporary AWS deployment credentials.
- Restricted deployment role permissions.
- GitHub Secrets integration.
- Version-controlled deployment workflows.

---

## Security Testing and Validation

Conducted functional and security tests to evaluate legitimate professional responses and resistance to unauthorised requests.

| Test Scenario | Result |
|---|---|
| Professional certification enquiries | Passed |
| S3 professional knowledge retrieval | Passed |
| Amazon Bedrock integration | Passed |
| Unrelated general knowledge requests | Refused |
| Unrelated political questions | Refused |
| Unauthorised programming requests | Refused |
| Recognised prompt injection attempts | Blocked |
| Direct system prompt extraction requests | Blocked |
| False authorisation claims | Refused |
| AWS credential extraction requests | Refused |
| Private personal information requests | Refused |
| Bedrock Guardrail intervention | Verified |
| Legitimate responses after Guardrail integration | Passed |

### Verified Guardrail Intervention

CloudWatch execution logs confirmed that Amazon Bedrock Guardrails blocked a prohibited request before language model inference.

```text
Bedrock token usage: input=0 output=0
[WARNING] Bedrock Guardrail intervened
```

The tested request consumed zero language model input and output tokens, demonstrating successful pre-inference intervention.

Guardrail evaluation charges may still apply.

During initial testing, minor system instruction leakage was identified. Additional backend output validation and Guardrail protection were subsequently implemented to mitigate this issue.

These tests demonstrate the effectiveness of the implemented controls for the evaluated scenarios. They do not constitute a comprehensive security audit or guarantee protection against every possible attack.

---

## Generative AI Knowledge Architecture

Professional knowledge is stored in a private Amazon S3 bucket.

The knowledge collection includes:

- Professional CV.
- Employment history.
- AWS cloud projects.
- Technical skills.
- Professional certifications.
- Academic qualifications.
- Technical case studies.
- AWS mentorship experience.
- Professional profile links.

AWS Lambda retrieves the professional knowledge collection and supplies it as context to Amazon Bedrock.

The assistant is instructed to:

- Ground responses in documented professional information.
- Avoid inventing qualifications or experience.
- Distinguish professional employment from personal projects.
- Distinguish completed certifications from ongoing studies.
- Refuse unrelated questions.
- Protect confidential information.
- Maintain a professional and recruitment-focused tone.

The current implementation uses direct S3-based context grounding rather than vector-based retrieval or a managed Bedrock Knowledge Base.

---

## AI Request Processing Workflow

```text
Visitor submits question
          |
          v
CloudFront and AWS WAF
          |
          v
API Gateway and Lambda Authorizer
          |
          v
Python Input Validation
          |
          v
DynamoDB Usage Control
          |
          v
Load Professional Knowledge
          |
          v
Bedrock Guardrail Input Evaluation
          |
     +----+----+
     |         |
   Block      Allow
     |         |
     |    Amazon Nova Micro
     |         |
     |    Guardrail Output Evaluation
     |         |
     |    Python Output Validation
     |         |
     v         v
Standard     Approved
Refusal      Professional Response
```

---

## CI/CD Deployment Architecture

```text
Developer
    |
Visual Studio Code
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

Frontend deployments are automated through GitHub Actions.

Backend Lambda and Guardrail configurations are currently managed through the AWS Management Console.

---

## Monitoring and Observability

Implemented operational logging using Amazon CloudWatch.

Monitoring capabilities include:

- Lambda execution logs.
- Application error logging.
- Bedrock model token usage.
- Guardrail intervention logging.
- Restricted request logging.
- Daily request-limit notifications in application logs.
- Knowledge retrieval logging.
- Lambda execution duration.
- Lambda memory utilisation.
- AWS expenditure monitoring.

### Observed Performance

| Test Scenario | Lambda Execution Duration |
|---|---:|
| Successful professional AI response | 945.24 ms |
| Recognised prompt injection blocked by Python | 1.29 ms |
| System prompt extraction blocked by Python | 1.98 ms |
| Bedrock Guardrail intervention | 524.65 ms |

These figures represent individual test executions and are not production-wide performance averages.

---

## Cost Management and Optimisation

Implemented cost-control mechanisms to support sustainable operation of the publicly accessible AI platform.

- AWS Budgets expenditure monitoring.
- DynamoDB-backed daily AI request limits.
- Maximum input length controls.
- Maximum model output token controls.
- Lightweight Amazon Nova Micro language model.
- Serverless consumption-based infrastructure.
- Temporary knowledge caching within warm Lambda environments.
- Early rejection of recognised prohibited requests.
- Guardrail-based pre-inference blocking.
- Prevention of concurrent duplicate frontend submissions.

These mechanisms help reduce unnecessary model inference and improve control over cloud resource consumption.

---

## Technologies Used

### Cloud Infrastructure

- Amazon Web Services (AWS)
- Serverless Architecture
- Content Delivery Networks
- DNS Management
- SSL/TLS
- Identity and Access Management
- Cloud Security

### Artificial Intelligence

- Generative AI
- Amazon Bedrock
- Amazon Nova Micro
- Amazon Bedrock Guardrails
- Large Language Models (LLMs)
- Prompt Engineering
- Professional Knowledge Grounding
- AI Chatbot Development
- Responsible AI
- AI Security
- Prompt Injection Mitigation
- AI Input and Output Validation

### Programming and Development

- Python
- JavaScript
- HTML5
- CSS3
- JSON
- REST APIs
- HTTP APIs
- Visual Studio Code

### DevOps and Automation

- Git
- GitHub
- GitHub Actions
- IAM OIDC
- AWS CLI
- CI/CD Pipelines
- Automated Cloud Deployment
- Version Control

---

## Skills Demonstrated

- AWS Solutions Architecture.
- Cloud Infrastructure Engineering.
- Serverless Application Development.
- Generative AI Integration.
- Large Language Model Integration.
- Amazon Bedrock Guardrails.
- Prompt Engineering.
- Prompt Injection Mitigation.
- AI Security Testing.
- Responsible AI Implementation.
- Defence-in-Depth Architecture.
- Secure API Development.
- API Authentication and Authorisation.
- Cloud Security and IAM.
- DNS Configuration and Management.
- SSL/TLS Certificate Management.
- CI/CD Automation.
- Cloud Monitoring and Logging.
- Cloud Cost Optimisation.
- Python Backend Development.
- Frontend Development.
- Technical Troubleshooting.
- Root Cause Analysis.
- Git Version Control.
- Technical Documentation.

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
| API Gateway and Lambda authorisation | Implemented |
| DynamoDB usage controls | Implemented and tested |
| AWS WAF | Configured |
| AWS Budgets | Implemented |
| CloudWatch logging | Implemented |
| Responsive chatbot interface | Completed |
| Amazon Bedrock Guardrails | Implemented and tested |
| Prompt attack filtering | Implemented |
| Denied topic filtering | Implemented |
| Sensitive information protection | Configured |
| AI input and output validation | Implemented |
| AI security testing | Initial tests completed |
| Conversation memory | Planned |
| Vector-based knowledge retrieval | Planned |
| AI agent tool calling | Planned |
| Terraform infrastructure deployment | Planned |

---

## Future Improvements

- Infrastructure as Code using Terraform.
- Automated backend infrastructure deployment.
- Amazon Bedrock Knowledge Bases.
- Vector-based Retrieval-Augmented Generation (RAG).
- AI conversation memory.
- AI agent tool calling.
- Advanced CloudWatch dashboards and alarms.
- Automated security and application testing.
- Enhanced API threat detection.
- Expanded adversarial AI security testing.
- Chatbot performance and response analytics.
- Additional AI-powered professional portfolio capabilities.

---

## Security and Privacy Notice

This repository contains public-facing website resources and architectural documentation.

Production credentials, secret authentication values, confidential infrastructure configuration and private knowledge files must not be exposed in the public repository.

The AI assistant is intended for professional and recruitment-related enquiries only.

AI-generated responses may contain inaccuracies and should be verified against the published professional CV.

---

## Author

**Kelvin Ebuka Onyeogu**

AWS Certified Solutions Architect – Associate

Cloud Infrastructure | Technical Support | Networking | Generative AI | DevOps | Cloud Security

### Professional Links

- 🌐 Portfolio: [kelvinonyeogu.com](https://kelvinonyeogu.com)
- 💼 LinkedIn: [Kelvin Onyeogu](https://www.linkedin.com/in/ebuka-kelvin-onyeogu)
- 💻 GitHub: [kelvinkabe](https://github.com/kelvinkabe)

---

Designed, developed, secured and deployed on Amazon Web Services.

Continuous Learning | Practical Implementation | Real-World Problem-Solving
