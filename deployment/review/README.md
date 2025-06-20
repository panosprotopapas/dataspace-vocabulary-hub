# Review/MR environment files
This directory contains everything that is needed to spin up ephemeral review environments (see the review [Gitlab CD/CD pipeline](../../.gitlab/cicd/review.yml)).

## Templating
All files in the `./templates` directory are passed through `envsubst` and copied to the `review` directory before the job scripts are started (this is done in the `.review-base` hidden job). All environment variables that are known in the Gitlab runner can be substituted into these files. 