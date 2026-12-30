.PHONY: check check-harness check-backend check-mobile dev

check: check-harness $(addprefix check-,$(wildcard backend mobile))

dev:
	cd mobile && npm run preview
	cd backend && go run .

check-harness:
	@test -s AGENTS.md
	@test -s .codex/agents/curadoria.toml
	@grep -Fxq 'name = "curadoria"' .codex/agents/curadoria.toml
	@for skill in ponytail ponytail-review grilling domain-modeling diagnosing-bugs safe-push; do \
		grep -Fxq "name: $$skill" ".agents/skills/$$skill/SKILL.md" || exit 1; \
	done
	@test -x .agents/skills/safe-push/scripts/pre-push
	git diff --cached --check
	git diff --check

check-backend:
	@test -f backend/go.mod || { echo "Falta backend/go.mod"; exit 1; }
	cd backend && go vet ./... && go test ./...
	@files=$$(cd backend && gofmt -l .) || exit 1; \
	if [ -n "$$files" ]; then echo "Execute gofmt em $$files"; exit 1; fi

check-mobile:
	@test -f mobile/package.json || { echo "Falta mobile/package.json"; exit 1; }
	cd mobile && npm run check

.PHONY: seed seed-desenho
seed: seed-desenho

seed-desenho:
	cd backend && go run . -seed seeds/desenho.sql
