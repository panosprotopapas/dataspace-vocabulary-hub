FROM bitnami/kubectl:latest AS kubectl

FROM google/cloud-sdk:alpine

# Install required packages
RUN apk add --no-cache \
    gettext \
    openssl \
    bash \
    git \
    ca-certificates \
    jq

# Install Helm
RUN curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 \
 && chmod 700 get_helm.sh \
 && ./get_helm.sh

# Add kubectl
COPY --from=kubectl /opt/bitnami/kubectl/bin/kubectl /usr/local/bin/