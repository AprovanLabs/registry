import Properties
-- Generated from the operation descriptors by `pnpm --filter @utdk/e2e claims --write`.
-- Nested objects and lists are opaque; numbers are whole.

namespace Aws.Dynamodb

structure BatchExecuteStatement.Input where
  statements : Utdk.Json := ⟨""⟩
  returnConsumedCapacity : Option String := none

structure BatchExecuteStatement.Output where
  responses : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none

structure BatchGetItem.Input where
  requestItems : Utdk.Json := ⟨""⟩
  returnConsumedCapacity : Option String := none

structure BatchGetItem.Output where
  responses : Option Utdk.Json := none
  unprocessedKeys : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none

structure BatchWriteItem.Input where
  requestItems : Utdk.Json := ⟨""⟩
  returnConsumedCapacity : Option String := none
  returnItemCollectionMetrics : Option String := none

structure BatchWriteItem.Output where
  unprocessedItems : Option Utdk.Json := none
  itemCollectionMetrics : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none

structure CancelBulkOperation.Input where
  bulkOperationArn : String := ""

structure CancelBulkOperation.Output where
  bulkOperationArn : Option String := none
  bulkOperationStatus : Option String := none

structure CreateBackup.Input where
  tableName : String := ""
  backupName : String := ""

structure CreateBackup.Output where
  backupDetails : Option Utdk.Json := none

structure CreateGlobalTable.Input where
  globalTableName : String := ""
  replicationGroup : Utdk.Json := ⟨""⟩

structure CreateGlobalTable.Output where
  globalTableDescription : Option Utdk.Json := none

structure CreateTable.Input where
  attributeDefinitions : Option Utdk.Json := none
  tableName : String := ""
  keySchema : Option Utdk.Json := none
  localSecondaryIndexes : Option Utdk.Json := none
  globalSecondaryIndexes : Option Utdk.Json := none
  billingMode : Option String := none
  provisionedThroughput : Option Utdk.Json := none
  streamSpecification : Option Utdk.Json := none
  sSESpecification : Option Utdk.Json := none
  tags : Option Utdk.Json := none
  tableClass : Option String := none
  deletionProtectionEnabled : Option Bool := none
  warmThroughput : Option Utdk.Json := none
  resourcePolicy : Option String := none
  onDemandThroughput : Option Utdk.Json := none
  globalTableSourceArn : Option String := none
  globalTableSettingsReplicationMode : Option String := none
  vectorIndexes : Option Utdk.Json := none

structure CreateTable.Output where
  tableDescription : Option Utdk.Json := none

structure DeleteBackup.Input where
  backupArn : String := ""

structure DeleteBackup.Output where
  backupDescription : Option Utdk.Json := none

structure DeleteItem.Input where
  tableName : String := ""
  key : Utdk.Json := ⟨""⟩
  expected : Option Utdk.Json := none
  conditionalOperator : Option String := none
  returnValues : Option String := none
  returnConsumedCapacity : Option String := none
  returnItemCollectionMetrics : Option String := none
  conditionExpression : Option String := none
  expressionAttributeNames : Option Utdk.Json := none
  expressionAttributeValues : Option Utdk.Json := none
  returnValuesOnConditionCheckFailure : Option String := none

structure DeleteItem.Output where
  attributes : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none
  itemCollectionMetrics : Option Utdk.Json := none

structure DeleteResourcePolicy.Input where
  resourceArn : String := ""
  expectedRevisionId : Option String := none

structure DeleteResourcePolicy.Output where
  revisionId : Option String := none

structure DeleteTable.Input where
  tableName : String := ""

structure DeleteTable.Output where
  tableDescription : Option Utdk.Json := none

structure DescribeBackup.Input where
  backupArn : String := ""

structure DescribeBackup.Output where
  backupDescription : Option Utdk.Json := none

structure DescribeBulkOperation.Input where
  bulkOperationArn : String := ""

structure DescribeBulkOperation.Output where
  bulkOperationDescription : Option Utdk.Json := none

structure DescribeContinuousBackups.Input where
  tableName : String := ""

structure DescribeContinuousBackups.Output where
  continuousBackupsDescription : Option Utdk.Json := none

structure DescribeContributorInsights.Input where
  tableName : String := ""
  indexName : Option String := none

structure DescribeContributorInsights.Output where
  tableName : Option String := none
  indexName : Option String := none
  contributorInsightsRuleList : Option Utdk.Json := none
  contributorInsightsStatus : Option String := none
  lastUpdateDateTime : Option Int := none
  failureException : Option Utdk.Json := none
  contributorInsightsMode : Option String := none

structure DescribeEndpoints.Input where

structure DescribeEndpoints.Output where
  endpoints : Option Utdk.Json := none

structure DescribeExport.Input where
  exportArn : String := ""

structure DescribeExport.Output where
  exportDescription : Option Utdk.Json := none

structure DescribeGlobalTable.Input where
  globalTableName : String := ""

structure DescribeGlobalTable.Output where
  globalTableDescription : Option Utdk.Json := none

structure DescribeGlobalTableSettings.Input where
  globalTableName : String := ""

structure DescribeGlobalTableSettings.Output where
  globalTableName : Option String := none
  replicaSettings : Option Utdk.Json := none

structure DescribeImport.Input where
  importArn : String := ""

structure DescribeImport.Output where
  importTableDescription : Option Utdk.Json := none

structure DescribeKinesisStreamingDestination.Input where
  tableName : String := ""

structure DescribeKinesisStreamingDestination.Output where
  tableName : Option String := none
  kinesisDataStreamDestinations : Option Utdk.Json := none

structure DescribeLimits.Input where

structure DescribeLimits.Output where
  accountMaxReadCapacityUnits : Option Int := none
  accountMaxWriteCapacityUnits : Option Int := none
  tableMaxReadCapacityUnits : Option Int := none
  tableMaxWriteCapacityUnits : Option Int := none

structure DescribeTable.Input where
  tableName : String := ""

structure DescribeTable.Output where
  table : Option Utdk.Json := none

structure DescribeTableReplicaAutoScaling.Input where
  tableName : String := ""

structure DescribeTableReplicaAutoScaling.Output where
  tableAutoScalingDescription : Option Utdk.Json := none

structure DescribeTimeToLive.Input where
  tableName : String := ""

structure DescribeTimeToLive.Output where
  timeToLiveDescription : Option Utdk.Json := none

structure DisableKinesisStreamingDestination.Input where
  tableName : String := ""
  streamArn : String := ""
  enableKinesisStreamingConfiguration : Option Utdk.Json := none

structure DisableKinesisStreamingDestination.Output where
  tableName : Option String := none
  streamArn : Option String := none
  destinationStatus : Option String := none
  enableKinesisStreamingConfiguration : Option Utdk.Json := none

structure EnableKinesisStreamingDestination.Input where
  tableName : String := ""
  streamArn : String := ""
  enableKinesisStreamingConfiguration : Option Utdk.Json := none

structure EnableKinesisStreamingDestination.Output where
  tableName : Option String := none
  streamArn : Option String := none
  destinationStatus : Option String := none
  enableKinesisStreamingConfiguration : Option Utdk.Json := none

structure ExecuteStatement.Input where
  statement : String := ""
  parameters : Option Utdk.Json := none
  consistentRead : Option Bool := none
  nextToken : Option String := none
  returnConsumedCapacity : Option String := none
  limit : Option Int := none
  returnValuesOnConditionCheckFailure : Option String := none

structure ExecuteStatement.Output where
  items : Option Utdk.Json := none
  nextToken : Option String := none
  consumedCapacity : Option Utdk.Json := none
  lastEvaluatedKey : Option Utdk.Json := none

structure ExecuteTransaction.Input where
  transactStatements : Utdk.Json := ⟨""⟩
  clientRequestToken : Option String := none
  returnConsumedCapacity : Option String := none

structure ExecuteTransaction.Output where
  responses : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none

structure ExportTableToPointInTime.Input where
  tableArn : String := ""
  exportTime : Option Int := none
  clientToken : Option String := none
  s3Bucket : String := ""
  s3BucketOwner : Option String := none
  s3Prefix : Option String := none
  s3SseAlgorithm : Option String := none
  s3SseKmsKeyId : Option String := none
  exportFormat : Option String := none
  exportType : Option String := none
  incrementalExportSpecification : Option Utdk.Json := none
  filterSpecification : Option Utdk.Json := none

structure ExportTableToPointInTime.Output where
  exportDescription : Option Utdk.Json := none

structure GetItem.Input where
  tableName : String := ""
  key : Utdk.Json := ⟨""⟩
  attributesToGet : Option Utdk.Json := none
  consistentRead : Option Bool := none
  returnConsumedCapacity : Option String := none
  projectionExpression : Option String := none
  expressionAttributeNames : Option Utdk.Json := none

structure GetItem.Output where
  item : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none

structure GetResourcePolicy.Input where
  resourceArn : String := ""

structure GetResourcePolicy.Output where
  policy : Option String := none
  revisionId : Option String := none

structure ImportTable.Input where
  clientToken : Option String := none
  s3BucketSource : Utdk.Json := ⟨""⟩
  inputFormat : String := ""
  inputFormatOptions : Option Utdk.Json := none
  inputCompressionType : Option String := none
  tableCreationParameters : Utdk.Json := ⟨""⟩

structure ImportTable.Output where
  importTableDescription : Option Utdk.Json := none

structure ListBackups.Input where
  tableName : Option String := none
  limit : Option Int := none
  timeRangeLowerBound : Option Int := none
  timeRangeUpperBound : Option Int := none
  exclusiveStartBackupArn : Option String := none
  backupType : Option String := none

structure ListBackups.Output where
  backupSummaries : Option Utdk.Json := none
  lastEvaluatedBackupArn : Option String := none

structure ListBulkOperations.Input where
  maxResults : Option Int := none
  nextToken : Option String := none

structure ListBulkOperations.Output where
  bulkOperationsSummaryList : Option Utdk.Json := none
  nextToken : Option String := none

structure ListContributorInsights.Input where
  tableName : Option String := none
  nextToken : Option String := none
  maxResults : Option Int := none

structure ListContributorInsights.Output where
  contributorInsightsSummaries : Option Utdk.Json := none
  nextToken : Option String := none

structure ListExports.Input where
  tableArn : Option String := none
  maxResults : Option Int := none
  nextToken : Option String := none

structure ListExports.Output where
  exportSummaries : Option Utdk.Json := none
  nextToken : Option String := none

structure ListGlobalTables.Input where
  exclusiveStartGlobalTableName : Option String := none
  limit : Option Int := none
  regionName : Option String := none

structure ListGlobalTables.Output where
  globalTables : Option Utdk.Json := none
  lastEvaluatedGlobalTableName : Option String := none

structure ListImports.Input where
  tableArn : Option String := none
  pageSize : Option Int := none
  nextToken : Option String := none

structure ListImports.Output where
  importSummaryList : Option Utdk.Json := none
  nextToken : Option String := none

structure ListTables.Input where
  exclusiveStartTableName : Option String := none
  limit : Option Int := none

structure ListTables.Output where
  tableNames : Option Utdk.Json := none
  lastEvaluatedTableName : Option String := none

structure ListTagsOfResource.Input where
  resourceArn : String := ""
  nextToken : Option String := none

structure ListTagsOfResource.Output where
  tags : Option Utdk.Json := none
  nextToken : Option String := none

structure PutItem.Input where
  tableName : String := ""
  item : Utdk.Json := ⟨""⟩
  expected : Option Utdk.Json := none
  returnValues : Option String := none
  returnConsumedCapacity : Option String := none
  returnItemCollectionMetrics : Option String := none
  conditionalOperator : Option String := none
  conditionExpression : Option String := none
  expressionAttributeNames : Option Utdk.Json := none
  expressionAttributeValues : Option Utdk.Json := none
  returnValuesOnConditionCheckFailure : Option String := none

structure PutItem.Output where
  attributes : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none
  itemCollectionMetrics : Option Utdk.Json := none

structure PutResourcePolicy.Input where
  resourceArn : String := ""
  policy : String := ""
  expectedRevisionId : Option String := none
  confirmRemoveSelfResourceAccess : Option Bool := none

structure PutResourcePolicy.Output where
  revisionId : Option String := none

structure Query.Input where
  tableName : String := ""
  indexName : Option String := none
  select : Option String := none
  attributesToGet : Option Utdk.Json := none
  limit : Option Int := none
  consistentRead : Option Bool := none
  keyConditions : Option Utdk.Json := none
  queryFilter : Option Utdk.Json := none
  conditionalOperator : Option String := none
  scanIndexForward : Option Bool := none
  exclusiveStartKey : Option Utdk.Json := none
  returnConsumedCapacity : Option String := none
  projectionExpression : Option String := none
  filterExpression : Option String := none
  keyConditionExpression : Option String := none
  expressionAttributeNames : Option Utdk.Json := none
  expressionAttributeValues : Option Utdk.Json := none

structure Query.Output where
  items : Option Utdk.Json := none
  count : Option Int := none
  scannedCount : Option Int := none
  lastEvaluatedKey : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none

structure RestoreTableFromBackup.Input where
  targetTableName : String := ""
  backupArn : String := ""
  billingModeOverride : Option String := none
  globalSecondaryIndexOverride : Option Utdk.Json := none
  localSecondaryIndexOverride : Option Utdk.Json := none
  provisionedThroughputOverride : Option Utdk.Json := none
  onDemandThroughputOverride : Option Utdk.Json := none
  sSESpecificationOverride : Option Utdk.Json := none
  vectorIndexOverride : Option Utdk.Json := none

structure RestoreTableFromBackup.Output where
  tableDescription : Option Utdk.Json := none

structure RestoreTableToPointInTime.Input where
  sourceTableArn : Option String := none
  sourceTableName : Option String := none
  targetTableName : String := ""
  useLatestRestorableTime : Option Bool := none
  restoreDateTime : Option Int := none
  billingModeOverride : Option String := none
  globalSecondaryIndexOverride : Option Utdk.Json := none
  localSecondaryIndexOverride : Option Utdk.Json := none
  provisionedThroughputOverride : Option Utdk.Json := none
  onDemandThroughputOverride : Option Utdk.Json := none
  sSESpecificationOverride : Option Utdk.Json := none
  vectorIndexOverride : Option Utdk.Json := none

structure RestoreTableToPointInTime.Output where
  tableDescription : Option Utdk.Json := none

structure Scan.Input where
  tableName : String := ""
  indexName : Option String := none
  attributesToGet : Option Utdk.Json := none
  limit : Option Int := none
  select : Option String := none
  scanFilter : Option Utdk.Json := none
  conditionalOperator : Option String := none
  exclusiveStartKey : Option Utdk.Json := none
  returnConsumedCapacity : Option String := none
  totalSegments : Option Int := none
  segment : Option Int := none
  projectionExpression : Option String := none
  filterExpression : Option String := none
  expressionAttributeNames : Option Utdk.Json := none
  expressionAttributeValues : Option Utdk.Json := none
  consistentRead : Option Bool := none

structure Scan.Output where
  items : Option Utdk.Json := none
  count : Option Int := none
  scannedCount : Option Int := none
  lastEvaluatedKey : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none

structure SearchVectors.Input where
  tableName : String := ""
  indexName : String := ""
  returnConsumedCapacity : Option String := none
  expressionAttributeNames : Option Utdk.Json := none
  expressionAttributeValues : Option Utdk.Json := none
  projectionExpression : Option String := none
  searchVector : Utdk.Json := ⟨""⟩
  searchConditionExpression : Option String := none
  topK : Int := 0

structure SearchVectors.Output where
  consumedCapacity : Option Utdk.Json := none
  searchResults : Option Utdk.Json := none

structure StartBulkPutItems.Input where
  clientToken : Option String := none
  inputS3Configuration : Utdk.Json := ⟨""⟩
  outputS3Configuration : Utdk.Json := ⟨""⟩
  tableName : String := ""
  maxWriteRequestUnits : Option Int := none
  performanceTier : Option String := none

structure StartBulkPutItems.Output where
  bulkOperationDescription : Option Utdk.Json := none

structure TagResource.Input where
  resourceArn : String := ""
  tags : Utdk.Json := ⟨""⟩

structure TagResource.Output where

structure TransactGetItems.Input where
  transactItems : Utdk.Json := ⟨""⟩
  returnConsumedCapacity : Option String := none

structure TransactGetItems.Output where
  consumedCapacity : Option Utdk.Json := none
  responses : Option Utdk.Json := none

structure TransactWriteItems.Input where
  transactItems : Utdk.Json := ⟨""⟩
  returnConsumedCapacity : Option String := none
  returnItemCollectionMetrics : Option String := none
  clientRequestToken : Option String := none

structure TransactWriteItems.Output where
  consumedCapacity : Option Utdk.Json := none
  itemCollectionMetrics : Option Utdk.Json := none

structure UntagResource.Input where
  resourceArn : String := ""
  tagKeys : Utdk.Json := ⟨""⟩

structure UntagResource.Output where

structure UpdateContinuousBackups.Input where
  tableName : String := ""
  pointInTimeRecoverySpecification : Utdk.Json := ⟨""⟩

structure UpdateContinuousBackups.Output where
  continuousBackupsDescription : Option Utdk.Json := none

structure UpdateContributorInsights.Input where
  tableName : String := ""
  indexName : Option String := none
  contributorInsightsAction : String := ""
  contributorInsightsMode : Option String := none

structure UpdateContributorInsights.Output where
  tableName : Option String := none
  indexName : Option String := none
  contributorInsightsStatus : Option String := none
  contributorInsightsMode : Option String := none

structure UpdateGlobalTable.Input where
  globalTableName : String := ""
  replicaUpdates : Utdk.Json := ⟨""⟩

structure UpdateGlobalTable.Output where
  globalTableDescription : Option Utdk.Json := none

structure UpdateGlobalTableSettings.Input where
  globalTableName : String := ""
  globalTableBillingMode : Option String := none
  globalTableProvisionedWriteCapacityUnits : Option Int := none
  globalTableProvisionedWriteCapacityAutoScalingSettingsUpdate : Option Utdk.Json := none
  globalTableGlobalSecondaryIndexSettingsUpdate : Option Utdk.Json := none
  replicaSettingsUpdate : Option Utdk.Json := none

structure UpdateGlobalTableSettings.Output where
  globalTableName : Option String := none
  replicaSettings : Option Utdk.Json := none

structure UpdateItem.Input where
  tableName : String := ""
  key : Utdk.Json := ⟨""⟩
  attributeUpdates : Option Utdk.Json := none
  expected : Option Utdk.Json := none
  conditionalOperator : Option String := none
  returnValues : Option String := none
  returnConsumedCapacity : Option String := none
  returnItemCollectionMetrics : Option String := none
  updateExpression : Option String := none
  conditionExpression : Option String := none
  expressionAttributeNames : Option Utdk.Json := none
  expressionAttributeValues : Option Utdk.Json := none
  returnValuesOnConditionCheckFailure : Option String := none

structure UpdateItem.Output where
  attributes : Option Utdk.Json := none
  consumedCapacity : Option Utdk.Json := none
  itemCollectionMetrics : Option Utdk.Json := none

structure UpdateKinesisStreamingDestination.Input where
  tableName : String := ""
  streamArn : String := ""
  updateKinesisStreamingConfiguration : Option Utdk.Json := none

structure UpdateKinesisStreamingDestination.Output where
  tableName : Option String := none
  streamArn : Option String := none
  destinationStatus : Option String := none
  updateKinesisStreamingConfiguration : Option Utdk.Json := none

structure UpdateTable.Input where
  attributeDefinitions : Option Utdk.Json := none
  tableName : String := ""
  billingMode : Option String := none
  provisionedThroughput : Option Utdk.Json := none
  globalSecondaryIndexUpdates : Option Utdk.Json := none
  streamSpecification : Option Utdk.Json := none
  sSESpecification : Option Utdk.Json := none
  replicaUpdates : Option Utdk.Json := none
  tableClass : Option String := none
  deletionProtectionEnabled : Option Bool := none
  multiRegionConsistency : Option String := none
  globalTableWitnessUpdates : Option Utdk.Json := none
  onDemandThroughput : Option Utdk.Json := none
  warmThroughput : Option Utdk.Json := none
  globalTableSettingsReplicationMode : Option String := none
  disassociationProtectionEnabled : Option Bool := none
  vectorIndexUpdates : Option Utdk.Json := none

structure UpdateTable.Output where
  tableDescription : Option Utdk.Json := none

structure UpdateTableReplicaAutoScaling.Input where
  globalSecondaryIndexUpdates : Option Utdk.Json := none
  tableName : String := ""
  provisionedWriteCapacityAutoScalingUpdate : Option Utdk.Json := none
  replicaUpdates : Option Utdk.Json := none

structure UpdateTableReplicaAutoScaling.Output where
  tableAutoScalingDescription : Option Utdk.Json := none

structure UpdateTimeToLive.Input where
  tableName : String := ""
  timeToLiveSpecification : Utdk.Json := ⟨""⟩

structure UpdateTimeToLive.Output where
  timeToLiveSpecification : Option Utdk.Json := none

end Aws.Dynamodb
