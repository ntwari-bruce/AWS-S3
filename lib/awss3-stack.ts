import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3deploy from 'aws-cdk-lib/aws-s3-deployment';

export class MyS3WebsiteStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
    // Create the s3 Bucket
    // This mimics creating a bucket and enabling static website hosting
    const siteBucket = new s3.Bucket(this, 'MyCourseWebsiteBucket', {
      websiteIndexDocument: 'index.html',
      publicReadAccess: true,

      // aws now blocks public access by default. we must
      blockPublicAccess: {
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false
      },
      // cleanup helper: allows CDK to delete the bucket even if it has files in it
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // 2. Deploy (Upload) my website files
    //This mimics the "Upload" button in the s3 Console
    new s3deploy.BucketDeployment(this, 'DeployWebsite', {
      sources: [s3deploy.Source.asset('./website')], // Where the "html" files are locally
      destinationBucket: siteBucket,
    });

    // print the website url to the console after deployment
    new cdk.CfnOutput(this, 'WebsiteURL', {
      value: siteBucket.bucketWebsiteUrl,
      description: 'The URL of your hosted website',
    });
  }
}

