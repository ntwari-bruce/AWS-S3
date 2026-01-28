import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';

// CHANGE THIS LINE: point to your new filename '../lib/awss3-stack'
import { MyS3WebsiteStack } from '../lib/awss3-stack';

const app = new cdk.App();
new MyS3WebsiteStack(app, 'MyS3WebsiteStack', {
    /* If you don't know what to put here, you can usually leave it empty
       or uncomment the env lines below if you want to target a specific region */
    // env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});