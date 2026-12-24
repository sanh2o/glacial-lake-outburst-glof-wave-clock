# GLOF Moraine-Dam Wave Clock

**Question:** How many minutes do valley towns get when a Himalayan glacial lake bursts through its moraine wall?

> Walder–O'Connor empirical moraine-dam breach peak flow Q_p = 1.9·V^0.40·h^0.80 vs. floodwave arrival clock down steep alpine valleys.

Part of the open-calculation Tier 3 series (`#341`, `Extreme earth & weird hydrology`). Parent scaffold: `GlobalFloodBench`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/glacial-lake-outburst-glof-wave-clock/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Screening order-of-magnitude estimate only; never for operational dam-safety or evacuation design.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
