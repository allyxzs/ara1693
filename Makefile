.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1693 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1693 demo
grafico:
	./bin/ara1693 grafico > assets/grafico.svg
serve:
	./bin/ara1693 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1693 grafico > .grafico-check.svg && diff assets/grafico.svg .grafico-check.svg && rm -f .grafico-check.svg
	./bin/ara1693 demo > /dev/null
	./bin/ara1693 analyze exemplo/exemplo.json > /dev/null
clean:
	rm -rf node_modules __pycache__ tools/__pycache__ .grafico-check.svg
