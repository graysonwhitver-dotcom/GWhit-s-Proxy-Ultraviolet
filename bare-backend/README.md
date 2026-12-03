# GWhit Bare Backend

This folder contains the Node.js Bare server service for the GWhit Ultraviolet frontend.

## Deploy on Render

1. Confirm with the school tech team that they approve hosting this backend as a public HTTPS service.
2. In Render, create a new **Web Service** and connect this repository.
3. Set **Root Directory** to `bare-backend`.
4. Set **Build Command** to `npm install`.
5. Set **Start Command** to `npm start`.
6. Choose a plan and deploy.
7. After it deploys, copy the service's HTTPS URL. Do not add a trailing slash when sharing it for configuration.

The service listens on Render's `PORT` environment variable and binds to `0.0.0.0`.

## Important

- This is a public network service unless the hosting provider or school adds access controls. Have the tech team review its exposure and usage limits before deployment.
- Keep the service URL private until the tech team has approved the deployment.
- A free Render service may sleep after inactivity, so the first request after a quiet period can take longer.
- The frontend's Bare URL has not been changed yet. Once the service is deployed, its exact HTTPS URL must be added to `uv.config.js`.
- This project uses an older Ultraviolet frontend. Confirm protocol compatibility with the deployed Bare server before treating the proxy as ready for use.
