# Deploy Project

Use the **deployer** agent to prepare and deploy the current Laravel + React project.

Target environment: $ARGUMENTS

The deployer will:
1. Run the pre-deployment checklist (config cache, migrations, build assets).
2. Configure the server environment based on the target.
3. Set up CI/CD if needed.
4. Verify the deployment was successful.
