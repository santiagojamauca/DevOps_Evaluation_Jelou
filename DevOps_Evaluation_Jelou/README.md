# DevOps Evaluation - Jelou

This repo contains a complete solution:
- Users microservice (Node.js + Express + Sequelize + Postgres)
- Dockerfile
- docker-compose for local dev
- Terraform on AWS (ECR + ECS Fargate + ALB + RDS + VPC)
- GitHub Actions CI/CD

## Local run

```bash
docker compose up --build
# Create
curl -X POST localhost:3000/users -H 'Content-Type: application/json' -d '{"name":"Ada","email":"ada@lovelace.dev"}'
# Get
curl localhost:3000/users/1
```

## AWS Deploy (Terraform)

```bash
cd terraform
terraform init
terraform apply -auto-approve -var="db_password=SuperSecret123!"
```

**Outputs**: `alb_dns`, `ecr_repo_url`

## CI/CD (GitHub Actions)

On push to `main`/`master`, the pipeline:
1. Configures AWS access via OIDC and `AWS_ROLE_TO_ASSUME`
2. Builds and pushes the app image to ECR
3. Applies Terraform with `TF_VAR_app_image_tag` = commit SHA

### Required repository secrets
- `AWS_ROLE_TO_ASSUME` — IAM role ARN to assume from GitHub OIDC
- `DB_PASSWORD` — Password for RDS Postgres

---

> Endpoints:
> - `POST /users {name,email}` → 201
> - `GET /users/:id` → 200/404
> - `PUT /users/:id` → 200/404
> - `DELETE /users/:id` → 204/404
