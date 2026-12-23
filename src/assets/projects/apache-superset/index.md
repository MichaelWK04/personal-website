---
title: "Apache Superset"
start: 2026-12
description: "Merged open-source contribution for Apache Superset: Implemented new import and export feature for CSS Templates"
github: https://github.com/apache/superset
image: superset.png
---

[Apache Superset](https://superset.apache.org/) is an open-source data visualization and dashboards platform with over 70k stars on GitHub and used by hundreds of companies.

Users can style dashboards using CSS with CSS Templates, but importing/exporting required copying and pasting text. A group and I contributed a new feature that lets users import and export one or more CSS Templates using CSS files. I worked on the importing, which takes one or more CSS files and converts the file into Superset's CSS Template schema.

[Link to Merged Pull Request](https://github.com/apache/superset/pull/46651)


### Implementation details
* Added REST API endpoints for importing and exporting, plus the buttons and file upload modal that use them.
* Each file's type, size, encoding, and CSS are checked before anything is saved. One invalid file blocks the whole import, so users never end up with a partial import.
* Templates can share a name, so files in a zip are numbered to avoid collisions, like `name.css` and `name (1).css`.
* Wrote backend and frontend tests for the new functionality.
\
\
Import:
![Import CSS Templates Modal](import.png)
\
Bulk Exporting:
![Bulk Exporting](export.png)
