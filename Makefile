.DEFAULT_GOAL := help
.PHONY: zip help install dev build start lint test test-unit test-e2e \
	migrate migrate-create seed prod-migrate prod-seed prod-migrate-status \
	netlify-login netlify-link deploy-preview deploy

NETLIFY := pnpm dlx --package=netlify-cli netlify

help: ## List the commands
	@grep -E '^[a-zA-Z0-9_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[33m%-20s\033[0m %s\n", $$1, $$2}'

# --- Development (uses .env) -------------------------------------------------

install: ## Install dependencies
	pnpm install

dev: ## Run the site locally at http://localhost:3000
	pnpm dev

build: ## Production build (uses .env.production over .env)
	pnpm build

start: ## Serve the production build locally
	pnpm start

lint: ## Lint and typecheck
	pnpm lint
	pnpm exec tsc --noEmit

test: ## Run unit and end-to-end tests
	pnpm test

test-unit: ## Run unit tests
	pnpm test:unit

test-e2e: ## Run end-to-end tests
	pnpm test:e2e

migrate: ## Apply migrations to the development database
	pnpm payload migrate

migrate-create: ## Create a migration after changing collections: make migrate-create name=add_field
	@test -n "$(name)" || (echo "Usage: make migrate-create name=<migration_name>" && exit 1)
	pnpm payload migrate:create $(name)

seed: ## Seed the development database (first admin + starting content)
	pnpm seed

# --- Production database (uses .env.production over .env) --------------------

prod-migrate-status: ## Show which migrations the production database has
	NODE_ENV=production pnpm payload migrate:status

prod-migrate: ## Apply migrations to the production database
	NODE_ENV=production pnpm payload migrate

prod-seed: ## Seed the production database (first admin + starting content; overwrites seeded content)
	NODE_ENV=production pnpm seed

# --- Netlify (manual deploys without Git) ------------------------------------

UPLOAD := upload/gbingo-site.zip

zip: ## Zip the committed project for Netlify's "Upload your project files" (no .env, no node_modules)
	@test -z "$$(git status --porcelain)" || echo "Note: uncommitted changes are NOT included; commit them first to ship them."
	@mkdir -p upload
	git archive --format=zip --prefix=gbingo/ -o $(UPLOAD) HEAD
	@echo "Created $(UPLOAD) — drop it on Netlify (logged in) to build and deploy."

netlify-login: ## Sign the Netlify CLI in to your account
	$(NETLIFY) login

netlify-link: ## Link this folder to your Netlify site (once)
	$(NETLIFY) link

deploy-preview: ## Build locally and upload a draft deploy with its own preview URL
	NODE_ENV=production $(NETLIFY) deploy --build

deploy: ## Build locally and upload to the live site
	NODE_ENV=production $(NETLIFY) deploy --build --prod
