#!/usr/bin/env bash
# Writes the two read-only deploy keys from the environment to ~/.ssh, as the ssh hosts
# shell-repo (Dacode45/world-above-3js) and horizon-repo (Dacode45/world-above-horizon).
# Remove them with: rm -rf ~/.ssh
set -euo pipefail
umask 077
mkdir -p ~/.ssh
printf '%s\n' "$SHELL_DEPLOY_KEY" > ~/.ssh/shell-repo
printf '%s\n' "$HORIZON_DEPLOY_KEY" > ~/.ssh/horizon-repo
# GitHub's ed25519 host key, as https://api.github.com/meta lists it.
echo 'github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl' > ~/.ssh/known_hosts
for host in shell-repo horizon-repo; do
  printf 'Host %s\n  HostName github.com\n  HostKeyAlias github.com\n  User git\n  IdentityFile ~/.ssh/%s\n  IdentitiesOnly yes\n' "$host" "$host"
done > ~/.ssh/config
