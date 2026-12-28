import type { AccessToken, AccessTokenNullable, AccountsBalanceGetRequestOptions, AccountsGetRequestOptions, AccountsGetResponse, AchClass, ApiClientId, ApiSecret, ApplicationGetResponse, ApplicationId, AssetReportAuditCopyCreateResponse, AssetReportAuditCopyPdfGetResponse, AssetReportAuditCopyRemoveResponse, AssetReportCreateRequestOptions, AssetReportCreateResponse, AssetReportFilterResponse, AssetReportFreddieGetResponse, AssetReportGetRequestOptions, AssetReportGetResponse, AssetReportPdfGetRequestOptions, AssetReportPdfGetResponse, AssetReportRefreshAssetReportToken, AssetReportRefreshRequestOptions, AssetReportRefreshResponse, AssetReportRemoveResponse, AssetReportToken, AssetReportTokenNullable, AuthGetRequestOptions, AuthGetResponse, AuthVerifyRequestNumbers, AuthVerifyResponse, BankTransferAccessToken, BankTransferAmount, BankTransferBalanceGetResponse, BankTransferCancelResponse, BankTransferCreateResponse, BankTransferDirection, BankTransferEventListBankTransferType, BankTransferEventListDirection, BankTransferEventListResponse, BankTransferEventSyncResponse, BankTransferEventType, BankTransferFailure, BankTransferGetResponse, BankTransferId, BankTransferIdempotencyKey, BankTransferListResponse, BankTransferMetadata, BankTransferMigrateAccountResponse, BankTransferNetwork, BankTransferSweepGetResponse, BankTransferSweepListResponse, BankTransferType, BankTransferUser, BeaconAccountRiskEvaluateEvaluationReason, BeaconAccountRiskEvaluateRequestOptions, BeaconAccountRiskEvaluateResponse, BeaconDuplicateGetResponse, BeaconDuplicateId, BeaconProgramId, BeaconReportCreateResponse, BeaconReportCreateType, BeaconReportGetResponse, BeaconReportId, BeaconReportListResponse, BeaconReportSyndicationGetResponse, BeaconReportSyndicationId, BeaconReportSyndicationListResponse, BeaconUserAccountInsightsGetResponse, BeaconUserCreateResponse, BeaconUserGetResponse, BeaconUserHistoryListResponse, BeaconUserId, BeaconUserRequestData, BeaconUserStatus, BeaconUserUpdateRequestData, BeaconUserUpdateResponse, BetaEwaReportV1GetResponse, BetaPartnerCustomerV1CreateResponse, BetaPartnerCustomerV1EnableResponse, BetaPartnerCustomerV1GetResponse, BetaPartnerCustomerV1UpdateResponse, BusinessVerificationCreateRequestBusiness, BusinessVerificationCreateResponse, BusinessVerificationGetResponse, BusinessVerificationId, CashFlowUpdatesEventWebhookCodes, CashflowReportGetRequestOptions, CashflowReportGetResponse, CashflowReportInsightsGetResponse, CashflowReportRefreshResponse, CashflowReportTransactionsGetRequestOptions, CashflowReportTransactionsGetResponse, CategoriesGetRequest, CategoriesGetResponse, ClientProvidedRawTransaction, ClientProvidedTransaction, ClientUserId, ClientUserIdentity, ConsentEventsGetResponse, ConsentPaymentIdempotencyKey, ConsumerReportPdfGetResponse, ConsumerReportPermissiblePurpose, ConsumerReportUserIdentity, CountryCode, CraCheckReportBaseReportGetResponse, CraCheckReportCashflowInsightsGetOptions, CraCheckReportCashflowInsightsGetResponse, CraCheckReportCreateBaseReportOptions, CraCheckReportCreatePartnerInsightsOptions, CraCheckReportCreateResponse, CraCheckReportIncomeInsightsGetOptions, CraCheckReportIncomeInsightsGetResponse, CraCheckReportLendScoreGetOptions, CraCheckReportLendScoreGetResponse, CraCheckReportNetworkInsightsGetOptions, CraCheckReportNetworkInsightsGetResponse, CraCheckReportPartnerInsightsGetOptions, CraCheckReportPartnerInsightsGetPartnerInsights, CraCheckReportPartnerInsightsGetResponse, CraCheckReportPdfGetResponse, CraCheckReportVerificationGetEmploymentRefreshOptions, CraCheckReportVerificationGetReportType, CraCheckReportVerificationGetResponse, CraCheckReportVerificationPdfGetResponse, CraCheckReportVerificationPdfReportType, CraCreditProfileInquiryType, CraCreditProfileReportGetResponse, CraCreditProfileReportType, CraCreditProfileReportVersion, CraLoanApplication, CraLoanRegister, CraLoanUnregister, CraLoanUnregisterResponse, CraLoanUpdate, CraLoansApplicationsRegisterResponse, CraLoansRegisterResponse, CraLoansUpdateResponse, CraMonitoringInsightsGetResponse, CraMonitoringInsightsSubscribeResponse, CraMonitoringInsightsSubscriptionId, CraMonitoringInsightsUnsubscribeResponse, CraPartnerInsightsGetResponse, CraPdfAddOns, CraUserTier, CreditAuditCopyTokenCreateResponse, CreditAuditCopyTokenRemoveResponse, CreditAuditCopyTokenUpdateResponse, CreditBankEmploymentGetResponse, CreditBankIncomeCategory, CreditBankIncomeGetRequestOptions, CreditBankIncomeGetResponse, CreditBankIncomePdfGetResponse, CreditBankIncomeRefreshRequestOptions, CreditBankIncomeRefreshResponse, CreditBankIncomeWebhookUpdateResponse, CreditBankStatementsUploadsGetRequestOptions, CreditBankStatementsUploadsGetResponse, CreditEmploymentGetResponse, CreditFreddieMacReportsGetResponse, CreditPayrollIncomeGetRequestOptions, CreditPayrollIncomeGetResponse, CreditPayrollIncomeParsingConfigUpdateResponse, CreditPayrollIncomePrecheckResponse, CreditPayrollIncomeRefreshRequestOptions, CreditPayrollIncomeRefreshResponse, CreditPayrollIncomeRiskSignalsGetResponse, CreditRelayCreateResponse, CreditRelayPdfGetResponse, CreditRelayRefreshResponse, CreditRelayRemoveResponse, CreditSessionsGetResponse, Cursor, CustomSandboxTransaction, DashboardUserGetResponse, DashboardUserId, DashboardUserListResponse, EmployersSearchResponse, EmploymentVerificationGetResponse, EntityWatchlistProgramId, EntityWatchlistScreeningHitId, EntityWatchlistScreeningId, EntityWatchlistSearchTerms, ExternalPaymentInitiationConsentOptions, ExternalPaymentOptions, ExternalPaymentScheduleRequest, FdxHateoasLink, FdxNotificationCategory, FdxNotificationPayload, FdxNotificationPriority, FdxNotificationSeverity, FdxNotificationType, FdxParty, FdxTimestamp, FraudAmount, GetRecipientResponse, GetRecipientsResponse, IdempotencyFlag, IdentityDocumentsUploadsGetRequestOptions, IdentityDocumentsUploadsGetResponse, IdentityGetRequestOptions, IdentityGetResponse, IdentityMatchRequestOptions, IdentityMatchResponse, IdentityMatchUser, IdentityRefreshResponse, IdentityVerificationAutofillCreateResponse, IdentityVerificationConsent, IdentityVerificationCreateRequestUser, IdentityVerificationCreateResponse, IdentityVerificationGetResponse, IdentityVerificationId, IdentityVerificationListResponse, IdentityVerificationRequestUser, IdentityVerificationRetryRequestStepsObject, IdentityVerificationRetryResponse, IdentityVerificationTemplateId, IncomeVerificationCreateRequestOptions, IncomeVerificationCreateResponse, IncomeVerificationDocParsingConfig, IncomeVerificationPaystubsGetResponse, IncomeVerificationPrecheckEmployer, IncomeVerificationPrecheckMilitaryInfo, IncomeVerificationPrecheckPayrollInstitution, IncomeVerificationPrecheckResponse, IncomeVerificationPrecheckUser, IncomeVerificationTaxformsGetResponse, InstitutionsGetByIdRequestOptions, InstitutionsGetByIdResponse, InstitutionsGetRequestOptions, InstitutionsGetResponse, InstitutionsSearchRequestOptions, InstitutionsSearchResponse, InvestmentHoldingsGetRequestOptions, InvestmentsAuthGetRequestOptions, InvestmentsAuthGetResponse, InvestmentsHoldingsGetResponse, InvestmentsRefreshResponse, InvestmentsTransactionsGetRequestOptions, InvestmentsTransactionsGetResponse, Iso8601Date, IssuesGetResponse, IssuesSearchResponse, IssuesSubscribeResponse, ItemAccessTokenInvalidateResponse, ItemActivityListResponse, ItemApplicationListResponse, ItemApplicationScopesUpdateResponse, ItemApplicationUnlinkResponse, ItemGetResponse, ItemHandleFraudReportResponse, ItemId, ItemImportRequestInstitutionId, ItemImportRequestOptions, ItemImportRequestUserAuth, ItemImportResponse, ItemProductsTerminateReasonCode, ItemProductsTerminateResponse, ItemPublicTokenCreateResponse, ItemPublicTokenExchangeResponse, ItemRemoveReasonCode, ItemRemoveResponse, ItemWebhookUpdateResponse, LedgerDepositIdempotencyKey, LedgerDistributeIdempotencyKey, LedgerEventSourceType, LedgerWithdrawIdempotencyKey, LiabilitiesGetRequestOptions, LiabilitiesGetResponse, LinkDeliveryCreateResponse, LinkDeliveryGetResponse, LinkDeliveryOptions, LinkOAuthCorrelationIdExchangeResponse, LinkTokenAccountFilters, LinkTokenCashflowReport, LinkTokenCreateCardSwitch, LinkTokenCreateHostedLink, LinkTokenCreateIdentity, LinkTokenCreateInstitutionData, LinkTokenCreateRequestAppearanceMode, LinkTokenCreateRequestAuth, LinkTokenCreateRequestBaseReport, LinkTokenCreateRequestCraOptions, LinkTokenCreateRequestCreditPartnerInsights, LinkTokenCreateRequestEmployment, LinkTokenCreateRequestIdentityVerification, LinkTokenCreateRequestIncomeVerification, LinkTokenCreateRequestPaymentConfiguration, LinkTokenCreateRequestPaymentInitiation, LinkTokenCreateRequestRedirectUri, LinkTokenCreateRequestStatements, LinkTokenCreateRequestTransfer, LinkTokenCreateRequestUpdate, LinkTokenCreateRequestUser, LinkTokenCreateResponse, LinkTokenEuConfig, LinkTokenGetResponse, LinkTokenInvestments, LinkTokenInvestmentsAuth, LinkTokenTransactions, MonitoringConsumerReportPermissiblePurpose, NetworkInsightsReportGetResponse, NetworkStatusGetResponse, NetworkStatusGetUser, NewUserId, OAuthAnyToken, OAuthGrantType, OAuthIntrospectResponse, OAuthRefreshToken, OAuthRevokeResponse, OAuthScope, OAuthSubjectTokenType, OAuthTokenResponse, OauthApiSecret, OriginatingFundSource, PartnerCustomerCreateResponse, PartnerCustomerEnableResponse, PartnerCustomerGetResponse, PartnerCustomerOAuthInstitutionsGetResponse, PartnerCustomerRemoveResponse, PartnerEndCustomerAddress, PartnerEndCustomerAssetsUnderManagement, PartnerEndCustomerBankAddendumAcceptance, PartnerEndCustomerBillingContact, PartnerEndCustomerCustomerSupportInfo, PartnerEndCustomerQuestionnaires, PartnerEndCustomerTechnicalContact, PaymentAmount, PaymentAmountToRefund, PaymentInitiationAddress, PaymentInitiationConsentConstraints, PaymentInitiationConsentCreateResponse, PaymentInitiationConsentGetResponse, PaymentInitiationConsentPayerDetails, PaymentInitiationConsentPaymentExecuteResponse, PaymentInitiationConsentProcessingMode, PaymentInitiationConsentRevokeResponse, PaymentInitiationConsentScope, PaymentInitiationConsentType, PaymentInitiationPaymentCreateResponse, PaymentInitiationPaymentGetResponse, PaymentInitiationPaymentListResponse, PaymentInitiationPaymentReverseResponse, PaymentInitiationPaymentTokenCreateResponse, PaymentInitiationRecipientCreateResponse, PaymentInitiationRecipientGetResponse, PaymentInitiationRecipientListResponse, PaymentProfileCreateResponse, PaymentProfileGetResponse, PaymentProfileRemoveResponse, PaymentProfileToken, PfcDetailedCategory, PfcPrimaryCategory, PlaidUserId, ProcessorAccountGetResponse, ProcessorAuthGetResponse, ProcessorBalanceGetRequestOptions, ProcessorBalanceGetResponse, ProcessorBankTransferCreateResponse, ProcessorIdentityGetResponse, ProcessorIdentityMatchResponse, ProcessorInvestmentsAuthGetResponse, ProcessorInvestmentsHoldingsGetResponse, ProcessorInvestmentsTransactionsGetResponse, ProcessorLiabilitiesGetResponse, ProcessorSignalDecisionReportResponse, ProcessorSignalEvaluateResponse, ProcessorSignalPrepareResponse, ProcessorSignalReturnReportResponse, ProcessorStripeBankAccountTokenCreateResponse, ProcessorToken, ProcessorTokenCreateResponse, ProcessorTokenPermissionsGetResponse, ProcessorTokenPermissionsSetResponse, ProcessorTokenWebhookUpdateResponse, ProcessorTransactionsGetRequestOptions, ProcessorTransactionsGetResponse, ProcessorTransactionsRecurringGetResponse, ProcessorTransactionsRefreshResponse, ProcessorTransactionsSyncResponse, Products, ProfileNetworkStatusGetResponse, ProtectBankAccount, ProtectComputeResponse, ProtectEvent, ProtectEventGetResponse, ProtectEventSendResponse, ProtectIncidentEvent, ProtectModelInputs, ProtectReportConfidence, ProtectReportCreateResponse, ProtectReportSource, ProtectReportType, ProtectUser, ProtectUserInsightsGetResponse, ReasonCode, RecipientBacsNullable, RecurringTransferId, ReportType, ReviewComment, SandboxBankIncomeFireWebhookResponse, SandboxBankIncomeWebhookFireRequestWebhookCode, SandboxBankIncomeWebhookFireRequestWebhookFields, SandboxBankTransferFireWebhookResponse, SandboxBankTransferSimulateResponse, SandboxCraCashflowUpdatesUpdateResponse, SandboxIncomeFireWebhookResponse, SandboxIncomeWebhookFireRequestWebhookCode, SandboxItemApplicationSeedResponse, SandboxItemFireWebhookResponse, SandboxItemResetLoginResponse, SandboxItemSetVerificationStatusResponse, SandboxOauthSelectAccountsResponse, SandboxPaymentProfileResetLoginResponse, SandboxPaymentSimulateResponse, SandboxProcessorTokenCreateRequestOptions, SandboxProcessorTokenCreateResponse, SandboxPublicTokenCreateRequestOptions, SandboxPublicTokenCreateResponse, SandboxTransactionsCreateResponse, SandboxTransferFireWebhookResponse, SandboxTransferLedgerDepositSimulateResponse, SandboxTransferLedgerSimulateAvailableResponse, SandboxTransferLedgerWithdrawSimulateResponse, SandboxTransferRefundSimulateResponse, SandboxTransferRepaymentSimulateResponse, SandboxTransferSimulateResponse, SandboxTransferSweepSimulateResponse, SandboxTransferTestClockAdvanceResponse, SandboxTransferTestClockCreateResponse, SandboxTransferTestClockGetResponse, SandboxTransferTestClockListResponse, SandboxUserResetLoginResponse, Scopes, ScopesContext, ScopesState, SessionTokenCreateRequestUser, SessionTokenCreateResponse, SignalDecisionOutcome, SignalDecisionReportResponse, SignalDevice, SignalEvaluateResponse, SignalPaymentMethod, SignalPrepareResponse, SignalReturnReportResponse, SignalScheduleDefaultPaymentMethod, SignalScheduleResponse, SignalUser, StatementsDownloadResponse, StatementsListResponse, StatementsRefreshResponse, Strategy, SweepDescription, SweepStatus, SweepTrigger, ThirdPartyUserToken, TransactionsEnhanceGetResponse, TransactionsEnrichRequestOptions, TransactionsEnrichResponse, TransactionsGetRequestOptions, TransactionsGetResponse, TransactionsRecurringGetRequestOptions, TransactionsRecurringGetResponse, TransactionsRefreshResponse, TransactionsRuleDetails, TransactionsRulesCreateResponse, TransactionsRulesListResponse, TransactionsRulesRemoveResponse, TransactionsSyncRequestOptions, TransactionsSyncResponse, TransactionsUserInsightsGetResponse, TransferAccessToken, TransferAccountId, TransferAchNetwork, TransferAmount, TransferAuthorizationCancelResponse, TransferAuthorizationCreateResponse, TransferAuthorizationDevice, TransferAuthorizationId, TransferAuthorizationIdempotencyKey, TransferAuthorizationUserInRequest, TransferBalanceGetResponse, TransferBalanceType, TransferCancelResponse, TransferCapabilitiesGetResponse, TransferConfigurationGetResponse, TransferCreateIdempotencyKey, TransferCreateResponse, TransferCreditFundsSource, TransferDevice, TransferDiligenceDocumentUploadResponse, TransferDiligenceSubmitResponse, TransferDocumentPurpose, TransferEventListResponse, TransferEventListTransferType, TransferEventSyncResponse, TransferEventType, TransferFacilitatorFee, TransferFailure, TransferFundingAccount, TransferFundingAccountWithDisplayName, TransferGetResponse, TransferId, TransferIdForRefund, TransferIntentCreateMode, TransferIntentCreateNetwork, TransferIntentCreateResponse, TransferIntentGetResponse, TransferLedgerDepositResponse, TransferLedgerDistributeResponse, TransferLedgerEventListResponse, TransferLedgerFundingAccountIdRequest, TransferLedgerGetResponse, TransferLedgerSweepSimulateEventType, TransferLedgerWithdrawResponse, TransferListResponse, TransferMetadata, TransferMetricsGetResponse, TransferMigrateAccountResponse, TransferMigratedFundingAccountIdRequest, TransferNetwork, TransferOriginatorClientId, TransferOriginatorCreateResponse, TransferOriginatorDiligence, TransferOriginatorFundingAccountCreateResponse, TransferOriginatorFundingAccountUpdateResponse, TransferOriginatorGetResponse, TransferOriginatorListResponse, TransferPaymentProfileToken, TransferPlatformOriginatorClientId, TransferPlatformOriginatorCreateResponse, TransferPlatformPersonAddress, TransferPlatformPersonCreateResponse, TransferPlatformPersonIdNumber, TransferPlatformPersonName, TransferPlatformRequirementSubmission, TransferPlatformRequirementSubmitResponse, TransferPlatformTosAcceptanceMetadata, TransferQuestionnaireCreateResponse, TransferRecurringCancelResponse, TransferRecurringCreateResponse, TransferRecurringGetResponse, TransferRecurringIdempotencyKey, TransferRecurringListResponse, TransferRecurringNetwork, TransferRecurringSchedule, TransferRefundAmount, TransferRefundCancelResponse, TransferRefundCreateResponse, TransferRefundGetResponse, TransferRefundId, TransferRefundIdempotencyKey, TransferRepaymentListResponse, TransferRepaymentReturnListResponse, TransferSweepGetResponse, TransferSweepId, TransferSweepListResponse, TransferTestClockId, TransferType, TransferUserInRequest, TransferUserInRequestDeprecated, TransferWireDetails, UpdateEntityScreeningRequestSearchTerms, UpdateIndividualScreeningRequestSearchTerms, UserAccountSessionEvent, UserAccountSessionEventSendResponse, UserAccountSessionGetResponse, UserBasedProducts, UserCreateResponse, UserFinancialDataRefreshResponse, UserGetResponse, UserId, UserIdentityRemoveResponse, UserItemsAssociateResponse, UserItemsGetResponse, UserItemsRemoveResponse, UserProductsTerminateResponse, UserRemoveResponse, UserThirdPartyTokenCreateResponse, UserThirdPartyTokenRemoveResponse, UserToken, UserTransactionsRefreshResponse, UserUpdateResponse, VirtualTime, WalletCreateResponse, WalletGetResponse, WalletIsoCurrencyCode, WalletListResponse, WalletTransactionAmount, WalletTransactionCounterparty, WalletTransactionExecuteResponse, WalletTransactionGetResponse, WalletTransactionIdempotencyKey, WalletTransactionListRequestOptions, WalletTransactionListResponse, WatchlistProgramId, WatchlistScreeningEntityCreateResponse, WatchlistScreeningEntityGetResponse, WatchlistScreeningEntityHistoryListResponse, WatchlistScreeningEntityHitListResponse, WatchlistScreeningEntityListResponse, WatchlistScreeningEntityProgramGetResponse, WatchlistScreeningEntityProgramListResponse, WatchlistScreeningEntityReviewCreateResponse, WatchlistScreeningEntityReviewListResponse, WatchlistScreeningEntityUpdateRequestResettableFieldList, WatchlistScreeningEntityUpdateResponse, WatchlistScreeningHitId, WatchlistScreeningIndividualCreateResponse, WatchlistScreeningIndividualGetResponse, WatchlistScreeningIndividualHistoryListResponse, WatchlistScreeningIndividualHitListResponse, WatchlistScreeningIndividualId, WatchlistScreeningIndividualListResponse, WatchlistScreeningIndividualProgramGetResponse, WatchlistScreeningIndividualProgramListResponse, WatchlistScreeningIndividualReviewCreateResponse, WatchlistScreeningIndividualReviewListResponse, WatchlistScreeningIndividualUpdateRequestResettableFieldList, WatchlistScreeningIndividualUpdateResponse, WatchlistScreeningRequestSearchTerms, WatchlistScreeningStatus, WebhookType, WebhookVerificationKeyGetResponse } from "./schemas.js";

export type PlaidClient = {
  /**
   * The `/asset_report/create` endpoint initiates the process of creating an Asset Report, which can then be retrieved by passing the `asset_report_token` return value to the `/asset_report/get` or `/asset_report/pdf/get` endpoints.  The Asset Report takes some time to be created and is not available immediately after calling `/asset_report/create`. The exact amount of time to create the report will vary depending on how many days of history are requested and will typically range from a few seconds to about one minute. When the Asset Report is ready to be retrieved using `/asset_report/get` or `/asset_report/pdf/get`, Plaid will fire a `PRODUCT_READY` webhook. For full details of the webhook schema, see [Asset Report webhooks](https://plaid.com/docs/api/products/assets/#webhooks).  The `/asset_report/create` endpoint creates an Asset Report at a moment in time. Asset Reports are immutable. To get an updated Asset Report, use the `/asset_report/refresh` endpoint.
   * @see /api/products/assets/#asset_reportcreate
   */
  assetReportCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** An array of access tokens corresponding to the Items that will be included in the report. The `assets` product must have been initialized for the Items during link; the Assets product cannot be added after initialization. */
    access_tokens?: (AccessToken)[];
    /** The maximum integer number of days of history to include in the Asset Report. If using Fannie Mae Day 1 Certainty, `days_requested` must be at least 61 for new originations or at least 31 for refinancings.  An Asset Report requested with "Additional History" (that is, with more than 61 days of transaction history) will incur an Additional History fee. */
    days_requested: number;
    options?: AssetReportCreateRequestOptions;
  }) => Promise<AssetReportCreateResponse>;

  /**
   * The `/asset_report/get` endpoint retrieves the Asset Report in JSON format. Before calling `/asset_report/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.  By default, an Asset Report includes transaction descriptions as returned by the bank, as opposed to parsed and categorized by Plaid. You can also receive cleaned and categorized transactions, as well as additional insights like merchant name or location information. We call this an Asset Report with Insights. An Asset Report with Insights provides transaction category, location, and merchant information in addition to the transaction strings provided in a standard Asset Report. To retrieve an Asset Report with Insights, call `/asset_report/get` endpoint with `include_insights` set to `true`.  For latency-sensitive applications, you can optionally call `/asset_report/create` with `options.add_ons` set to `["fast_assets"]`. This will cause Plaid to create two versions of the Asset Report: one with only current and available balance and identity information, and then later on the complete Asset Report. You will receive separate webhooks for each version of the Asset Report.
   * @see /api/products/assets/#asset_reportget
   */
  assetReportGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    asset_report_token?: AssetReportTokenNullable;
    /** The user token associated with the User for which to create an asset report for. The latest asset report associated with the User will be returned */
    user_token?: string;
    /** `true` if you would like to retrieve the Asset Report with Insights, `false` otherwise. This field defaults to `false` if omitted. */
    include_insights?: boolean;
    /** `true` to fetch "fast" version of asset report. Defaults to false if omitted. Can only be used if `/asset_report/create` was called with `options.add_ons` set to `["fast_assets"]`. */
    fast_report?: boolean;
    options?: AssetReportGetRequestOptions;
  }) => Promise<AssetReportGetResponse>;

  /**
   * The `/asset_report/pdf/get` endpoint retrieves the Asset Report in PDF format. Before calling `/asset_report/pdf/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.  The response to `/asset_report/pdf/get` is the PDF binary data. The `request_id`  is returned in the `Plaid-Request-ID` header.  [View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).
   * @see /api/products/assets/#asset_reportpdfget
   */
  assetReportPdfGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    asset_report_token: AssetReportToken;
    options?: AssetReportPdfGetRequestOptions;
  }) => Promise<AssetReportPdfGetResponse>;

  /**
   * An Asset Report is an immutable snapshot of a user's assets. In order to "refresh" an Asset Report you created previously, you can use the `/asset_report/refresh` endpoint to create a new Asset Report based on the old one, but with the most recent data available.  The new Asset Report will contain the same Items as the original Report, as well as the same filters applied by any call to `/asset_report/filter`. By default, the new Asset Report will also use the same parameters you submitted with your original `/asset_report/create` request, but the original `days_requested` value and the values of any parameters in the `options` object can be overridden with new values. To change these arguments, simply supply new values for them in your request to `/asset_report/refresh`. Submit an empty string ("") for any previously-populated fields you would like set as empty.
   * @see /api/products/assets/#asset_reportrefresh
   */
  assetReportRefresh: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    asset_report_token: AssetReportRefreshAssetReportToken;
    /** The maximum number of days of history to include in the Asset Report. Must be an integer. If not specified, the value from the original call to `/asset_report/create` will be used. */
    days_requested?: number | null;
    options?: AssetReportRefreshRequestOptions;
  }) => Promise<AssetReportRefreshResponse>;

  /**
   * By default, an Asset Report will contain all of the accounts on a given Item. In some cases, you may not want the Asset Report to contain all accounts. For example, you might have the end user choose which accounts are relevant in Link using the Account Select view, which you can enable in the dashboard. Or, you might always exclude certain account types or subtypes, which you can identify by using the `/accounts/get` endpoint. To narrow an Asset Report to only a subset of accounts, use the `/asset_report/filter` endpoint.  To exclude certain Accounts from an Asset Report, first use the `/asset_report/create` endpoint to create the report, then send the `asset_report_token` along with a list of `account_ids` to exclude to the `/asset_report/filter` endpoint, to create a new Asset Report which contains only a subset of the original Asset Report's data.  Because Asset Reports are immutable, calling `/asset_report/filter` does not alter the original Asset Report in any way; rather, `/asset_report/filter` creates a new Asset Report with a new token and id. Asset Reports created via `/asset_report/filter` do not contain new Asset data, and are not billed.  Plaid will fire a [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook once generation of the filtered Asset Report has completed.
   * @see /api/products/assets/#asset_reportfilter
   */
  assetReportFilter: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    asset_report_token: AssetReportToken;
    /** The accounts to exclude from the Asset Report, identified by `account_id`. */
    account_ids_to_exclude: (string)[];
  }) => Promise<AssetReportFilterResponse>;

  /**
   * The `/item/remove` endpoint allows you to invalidate an `access_token`, meaning you will not be able to create new Asset Reports with it. Removing an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove them specifically.  The `/asset_report/remove` endpoint allows you to remove access to an Asset Report. Removing an Asset Report invalidates its `asset_report_token`, meaning you will no longer be able to use it to access Report data or create new Audit Copies. Removing an Asset Report does not affect the underlying Items, but does invalidate any `audit_copy_tokens` associated with the Asset Report.
   * @see /api/products/assets/#asset_reportremove
   */
  assetReportRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    asset_report_token: AssetReportToken;
  }) => Promise<AssetReportRemoveResponse>;

  /**
   * Plaid can provide an Audit Copy of any Asset Report directly to a participating third party on your behalf. For example, Plaid can supply an Audit Copy directly to the GSEs on your behalf if you participate in Fannie Mae's Day 1 Certainty™ program or utilize Freddie Mac’s Loan Product Advisor® (LPA®) Asset and Income Modeler (AIM). An Audit Copy contains the same underlying data as the Asset Report.  To grant access to an Audit Copy, use the `/asset_report/audit_copy/create` endpoint to create an `audit_copy_token` and then pass that token to the third party who needs access. Each third party has its own `auditor_id`, for example `fannie_mae`. You’ll need to create a separate Audit Copy for each third party to whom you want to grant access to the Report.
   * @see /api/products/assets/#asset_reportaudit_copycreate
   */
  assetReportAuditCopyCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    asset_report_token: AssetReportToken;
    /** The `auditor_id` of the third party with whom you would like to share the Asset Report. */
    auditor_id?: string;
  }) => Promise<AssetReportAuditCopyCreateResponse>;

  /**
   * `/asset_report/audit_copy/get` allows auditors to get a copy of an Asset Report that was previously shared via the `/asset_report/audit_copy/create` endpoint.  The caller of `/asset_report/audit_copy/create` must provide the `audit_copy_token` to the auditor.  This token can then be used to call `/asset_report/audit_copy/get`.
   * @see /none/
   */
  assetReportAuditCopyGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `audit_copy_token` granting access to the Audit Copy you would like to get. */
    audit_copy_token: string;
  }) => Promise<AssetReportGetResponse>;

  /**
   * The `/asset_report/audit_copy/pdf/get` endpoint retrieves an Asset Report Audit Copy in PDF format. The caller must provide the `audit_copy_token` that was shared via the `/asset_report/audit_copy/create` endpoint.  The response to `/asset_report/audit_copy/pdf/get` is the PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.  [View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).
   * @see /none/
   */
  assetReportAuditCopyPdfGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `audit_copy_token` granting access to the Audit Copy you would like to get as a PDF. */
    audit_copy_token: string;
    options?: AssetReportPdfGetRequestOptions;
  }) => Promise<AssetReportAuditCopyPdfGetResponse>;

  /**
   * The `/asset_report/audit_copy/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Asset Report, the Asset Report itself and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.
   * @see /api/products/assets/#asset_reportaudit_copyremove
   */
  assetReportAuditCopyRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `audit_copy_token` granting access to the Audit Copy you would like to revoke. */
    audit_copy_token: string;
  }) => Promise<AssetReportAuditCopyRemoveResponse>;

  /**
   * This endpoint allows you to subscribe to insights for a user's linked CRA Item, which are updated between one and four times per day (best-effort). In the current Cash Flow Updates beta experience, only one Item per user may be subscribed for monitoring updates.
   * @see /api/products/check/#cramonitoring_insightssubscribe
   */
  craMonitoringInsightsSubscribe: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    /** The item ID to subscribe for Cash Flow Updates. */
    item_id?: string;
    /** URL to which Plaid will send Cash Flow Updates webhooks, for example when the requested Cash Flow Updates report is ready. */
    webhook: string;
    /** Income categories to include in Cash Flow Updates. If empty or `null`, this field will default to including all possible categories. */
    income_categories?: (CreditBankIncomeCategory)[] | null;
    user_token?: UserToken;
  }) => Promise<CraMonitoringInsightsSubscribeResponse>;

  /**
   * This endpoint allows you to unsubscribe from previously subscribed Monitoring Insights.
   * @see /api/products/check/#cramonitoring_insightsunsubscribe
   */
  craMonitoringInsightsUnsubscribe: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    subscription_id: CraMonitoringInsightsSubscriptionId;
  }) => Promise<CraMonitoringInsightsUnsubscribeResponse>;

  /**
   * This endpoint allows you to retrieve a Cash Flow Updates report by passing in the `user_id` referred to in the webhook you received.
   * @see /api/products/check/#cramonitoring_insightsget
   */
  craMonitoringInsightsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    consumer_report_permissible_purpose: MonitoringConsumerReportPermissiblePurpose;
    user_token?: UserToken;
  }) => Promise<CraMonitoringInsightsGetResponse>;

  /**
   * The `/credit/audit_copy_token/update` endpoint updates an existing  Audit Copy Token by adding the report tokens in the `report_tokens` field to the `audit_copy_token`. If the Audit Copy Token already contains a report of a certain type, it will be replaced with the token provided in the `report_tokens` field.
   * @see /none/
   */
  creditAuditCopyTokenUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `audit_copy_token` you would like to update. */
    audit_copy_token: string;
    /** Array of tokens which the specified Audit Copy Token will be updated with. The types of token supported are asset report token and employment report token. There can be at most 1 of each token type in the array. */
    report_tokens: (AssetReportToken)[];
  }) => Promise<CreditAuditCopyTokenUpdateResponse>;

  /**
   * `/cra/partner_insights/get` returns cash flow insights for a specified user.
   * @see /api/products/income/#crapartner_insightsget
   */
  craPartnerInsightsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
    user_tier?: CraUserTier;
  }) => Promise<CraPartnerInsightsGetResponse>;

  /**
   * This endpoint allows you to retrieve the Income Insights report for your user. You should call this endpoint after you’ve received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn’t have sufficient data to generate the base report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.  NOTE: The following schema was updated in April 2026 to reflect the response when the provided version is "II2". Please see [this document](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.0#heading=h.rudamzinus2i) for guidance on migrating to II2 if you are currently using the II1 version, and [this section](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.0#bookmark=id.tdcc2wpk0h60) for an example II1 response along with its [documentation](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.36c85n2ircqk#heading=h.79dwr5c1iszl).
   * @see /api/products/check/#cracheck_reportincome_insightsget
   */
  craCheckReportIncomeInsightsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    third_party_user_token?: ThirdPartyUserToken;
    user_id?: NewUserId;
    options?: CraCheckReportIncomeInsightsGetOptions;
  }) => Promise<CraCheckReportIncomeInsightsGetResponse>;

  /**
   * This endpoint allows you to retrieve the Base Report for your user, allowing you to receive comprehensive bank account and cash flow data. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the base report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.
   * @see /api/products/check/#cracheck_reportbase_reportget
   */
  craCheckReportBaseReportGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    third_party_user_token?: ThirdPartyUserToken;
    /** The item IDs to include in the Base Report. If not provided, all items associated with the user will be included. */
    item_ids?: (ItemId)[] | null;
    user_token?: UserToken;
    user_tier?: CraUserTier;
  }) => Promise<CraCheckReportBaseReportGetResponse>;

  /**
   * `/cra/check_report/pdf/get` retrieves the most recent Consumer Report in PDF format. By default, the most recent Base Report (if it exists) for the user will be returned. To request that the most recent Partner Insights or Income Insights report be included in the PDF as well, use the `add-ons` field.
   * @see /api/products/check/#cracheck_reportpdfget
   */
  craCheckReportPdfGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    third_party_user_token?: ThirdPartyUserToken;
    /** Use this field to include other reports in the PDF. */
    add_ons?: (CraPdfAddOns)[];
    user_token?: UserToken;
  }) => Promise<CraCheckReportPdfGetResponse>;

  /**
   * Use `/cra/check_report/create` to refresh data in an existing report. A Consumer Report will last for 24 hours before expiring; you should call any `/get` endpoints on the report before it expires. If a report expires, you can call `/cra/check_report/create` again to re-generate it and refresh the data in the report.
   * @see /api/products/check/#cracheck_reportcreate
   */
  craCheckReportCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    user_token?: UserToken;
    /** The destination URL to which webhooks will be sent  */
    webhook: string;
    /** The number of days of data to request for the report. Default value is 365; maximum is 731; minimum is 180. If a value lower than 180 is provided, a minimum of 180 days of history will be requested. */
    days_requested: number;
    /** The minimum number of days of data required for the report to be successfully generated. */
    days_required?: number;
    /** Client-generated identifier, which can be used by lenders to track loan applications. */
    client_report_id?: string | null;
    /** Specifies a list of products that will be eagerly generated when creating the report (in addition to the Base Report, which is always eagerly generated). These products will be made available before a success webhook is sent. Use this option to minimize response latency for product `/get` endpoints. Note that specifying `cra_partner_insights` in this field will trigger a billable event. Other products are not billed until the respective reports are fetched via product-specific `/get` endpoints. */
    products?: (Products)[] | null;
    base_report?: CraCheckReportCreateBaseReportOptions;
    cashflow_insights?: CraCheckReportCashflowInsightsGetOptions;
    partner_insights?: CraCheckReportCreatePartnerInsightsOptions;
    lend_score?: CraCheckReportLendScoreGetOptions;
    network_insights?: CraCheckReportNetworkInsightsGetOptions;
    /** Indicates that investment data should be extracted from the linked account(s). */
    include_investments?: boolean | null;
    income_insights?: CraCheckReportIncomeInsightsGetOptions;
    consumer_report_permissible_purpose: ConsumerReportPermissiblePurpose;
  }) => Promise<CraCheckReportCreateResponse>;

  /**
   * This endpoint allows you to retrieve the Partner Insights report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn’t have sufficient data to generate the base report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.  If you did not initialize Link with the `credit_partner_insights` product or have generated a report using `/cra/check_report/create`, we will call our partners to generate the insights when you call this endpoint. In this case, you may optionally provide parameters under `options` to configure which insights you want to receive.
   * @see /api/products/check/#cracheck_reportpartner_insightsget
   */
  craCheckReportPartnerInsightsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    third_party_user_token?: ThirdPartyUserToken;
    user_token?: UserToken;
    user_tier?: CraUserTier;
    partner_insights?: CraCheckReportPartnerInsightsGetPartnerInsights;
    options?: CraCheckReportPartnerInsightsGetOptions;
  }) => Promise<CraCheckReportPartnerInsightsGetResponse>;

  /**
   * This endpoint allows you to retrieve the Cashflow Insights report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn’t have sufficient data to generate the insights, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.  If you did not initialize Link with the `cra_cashflow_insights` product or have generated a report using `/cra/check_report/create`, we will generate the insights when you call this endpoint. In this case, you may optionally provide parameters under `options` to configure which insights you want to receive.
   * @see /api/products/check/#cracheck_reportcashflow_insightsget
   */
  craCheckReportCashflowInsightsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    third_party_user_token?: ThirdPartyUserToken;
    user_token?: UserToken;
    options?: CraCheckReportCashflowInsightsGetOptions;
  }) => Promise<CraCheckReportCashflowInsightsGetResponse>;

  /**
   * This endpoint allows you to retrieve the LendScore report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn’t have sufficient data to generate the insights, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.  If you did not initialize Link with the `cra_lend_score` product or call `/cra/check_report/create` with the `cra_lend_score` product, Plaid will generate the insights when you call this endpoint. In this case, you may optionally provide parameters under `options` to configure which insights you want to receive.
   * @see /api/products/check/#cracheck_reportlend_scoreget
   */
  craCheckReportLendScoreGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    third_party_user_token?: ThirdPartyUserToken;
    user_token?: UserToken;
    options?: CraCheckReportLendScoreGetOptions;
  }) => Promise<CraCheckReportLendScoreGetResponse>;

  /**
   * This endpoint allows you to retrieve the Network Insights product for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn’t have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.  If you did not initialize Link with the `cra_network_attributes` product or have generated a report using `/cra/check_report/create`, Plaid will generate the attributes when you call this endpoint.
   * @see /api/products/check/#cracheck_reportnetwork_insightsget
   */
  craCheckReportNetworkInsightsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    options?: CraCheckReportNetworkInsightsGetOptions;
    third_party_user_token?: ThirdPartyUserToken;
    user_token?: UserToken;
  }) => Promise<CraCheckReportNetworkInsightsGetResponse>;

  /**
   * This endpoint allows you to retrieve home lending reports for a user. To obtain a VoA or Employment Refresh report, you need to make sure that `cra_base_report` is included in the `products` parameter when calling `/link/token/create` or `/cra/check_report/create`.  You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`.  If the most recent consumer report for the user doesn’t have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`."
   * @see /api/products/check/#cracheck_reportverificationget
   */
  craCheckReportVerificationGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    /** Specifies which types of home lending reports are expected in the response */
    reports_requested: (CraCheckReportVerificationGetReportType)[];
    employment_refresh_options?: CraCheckReportVerificationGetEmploymentRefreshOptions;
    user_token?: UserToken;
  }) => Promise<CraCheckReportVerificationGetResponse>;

  /**
   * The `/cra/check_report/verification/pdf/get` endpoint retrieves the most recent Consumer Report in PDF format, specifically formatted for Home Lending verification use cases. Before calling this endpoint, ensure that you've created a VOA report through Link or the `/cra/check_report/create` endpoint, and have received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook.  The response to `/cra/check_report/verification/pdf/get` is the PDF binary data. The `request_id`  is returned in the `Plaid-Request-ID` header.
   * @see /api/products/check/#cracheck_reportverificationpdfget
   */
  craCheckReportVerificationPdfGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    third_party_user_token?: ThirdPartyUserToken;
    report_requested: CraCheckReportVerificationPdfReportType;
    user_token?: UserToken;
  }) => Promise<CraCheckReportVerificationPdfGetResponse>;

  /**
   * `/cra/loans/applications/register` registers loan applications and decisions.
   * @see /none/
   */
  craLoansApplicationsRegister: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A list of loan applications to register. */
    applications: (CraLoanApplication)[];
  }) => Promise<CraLoansApplicationsRegisterResponse>;

  /**
   * `/cra/loans/register` registers a list of loans to their applicants.
   * @see /none/
   */
  craLoansRegister: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A list of loans to register. */
    loans: (CraLoanRegister)[];
  }) => Promise<CraLoansRegisterResponse>;

  /**
   * `/cra/loans/update` updates loan information such as the status and payment history.
   * @see /none/
   */
  craLoansUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A list of loans to update. */
    loans: (CraLoanUpdate)[];
  }) => Promise<CraLoansUpdateResponse>;

  /**
   * `/cra/loans/unregister` indicates the loans have reached a final status and no further updates are expected.
   * @see /none/
   */
  craLoansUnregister: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A list of loans to unregister. */
    loans: (CraLoanUnregister)[];
  }) => Promise<CraLoanUnregisterResponse>;

  /**
   * `/cra/credit_profile/report/get` retrieves a credit profile report for a user.
   * @see /none/
   */
  craCreditProfileReportGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id: NewUserId;
    consumer_report_permissible_purpose: ConsumerReportPermissiblePurpose;
    /** Client-generated identifier, which can be used by lenders to track loan applications. */
    client_report_id: string;
    report_type: CraCreditProfileReportType;
    inquiry_type: CraCreditProfileInquiryType;
    version: CraCreditProfileReportVersion;
  }) => Promise<CraCreditProfileReportGetResponse>;

  /**
   * Retrieves all existing CRB Bank Income and Base reports for the consumer in PDF format.  Response is PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.
   * @see /none/
   */
  consumerReportPdfGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
  }) => Promise<ConsumerReportPdfGetResponse>;

  /**
   * `/oauth/token` issues an access token and refresh token depending on the `grant_type` provided. This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.
   * @see /api/oauth/#oauthtoken
   */
  oauthToken: (input: {
    grant_type: OAuthGrantType;
    client_id?: ApiClientId;
    client_secret?: OauthApiSecret;
    secret?: OauthApiSecret;
    scope?: OAuthScope;
    refresh_token?: OAuthRefreshToken;
    /** URI of the target resource server */
    resource?: string;
    /** Used when exchanging a token. The meaning depends on the `subject_token_type`:  - For `urn:plaid:params:tokens:user`: Must be the same as the `client_id`. - For `urn:plaid:params:oauth:user-token`: The other `client_id` to exchange tokens to. - For `urn:plaid:params:credit:multi-user`:  a `client_id` or one of the supported CRA partner URNs: `urn:plaid:params:cra-partner:experian`, `urn:plaid:params:cra-partner:fannie-mae`, or `urn:plaid:params:cra-partner:freddie-mac`. */
    audience?: string;
    /** Token representing the subject. The `subject token` must be an OAuth refresh token issued from the `/oauth/token` endpoint. The meaning depends on the `subject_token_type`. */
    subject_token?: string;
    subject_token_type?: OAuthSubjectTokenType;
  }) => Promise<OAuthTokenResponse>;

  /**
   * `/oauth/introspect` returns metadata about an access token or refresh token.  Note: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.
   * @see /api/oauth/#oauthintrospect
   */
  oauthIntrospect: (input: {
    token: OAuthAnyToken;
    client_id?: ApiClientId;
    client_secret?: OauthApiSecret;
    secret?: OauthApiSecret;
  }) => Promise<OAuthIntrospectResponse>;

  /**
   * `/oauth/revoke` revokes an access or refresh token, preventing any further use. If a refresh token is revoked, all access and refresh tokens derived from it are also revoked, including exchanged tokens.  Note: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.
   * @see /api/oauth/#oauthrevoke
   */
  oauthRevoke: (input: {
    token: OAuthAnyToken;
    client_id?: ApiClientId;
    client_secret?: OauthApiSecret;
    secret?: OauthApiSecret;
  }) => Promise<OAuthRevokeResponse>;

  /**
   * The `/statements/list` endpoint retrieves a list of all statements associated with an item.
   * @see /api/products/statements#statementslist
   */
  statementsList: (input: {
    access_token: AccessToken;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<StatementsListResponse>;

  /**
   * The `/statements/download` endpoint retrieves a single statement PDF in binary format.  The response will contain a `Plaid-Content-Hash` header containing a SHA 256 checksum of the statement. This can be used to verify that the file being sent by Plaid is the same file that was downloaded to your system.
   * @see /api/products/statements#statementsdownload
   */
  statementsDownload: (input: {
    access_token: AccessToken;
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Plaid's unique identifier for the statement. */
    statement_id: string;
  }) => Promise<StatementsDownloadResponse>;

  /**
   * `/statements/refresh` initiates an on-demand extraction to fetch the statements for the provided dates.
   * @see /api/products/statements#statementsrefresh
   */
  statementsRefresh: (input: {
    access_token: AccessToken;
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start date for statements, in "YYYY-MM-DD" format, e.g. "2023-08-30". To determine whether a statement falls within the specified date range, Plaid will use the statement posted date. The statement posted date is typically either the last day of the statement period, or the following day. */
    start_date: string;
    /** The end date for statements, in "YYYY-MM-DD" format, e.g. "2023-10-30". You can request up to two years of data. To determine whether a statement falls within the specified date range, Plaid will use the statement posted date. The statement posted date is typically either the last day of the statement period, or the following day. */
    end_date: string;
  }) => Promise<StatementsRefreshResponse>;

  /**
   * List a historical log of Item consent events. Consent logs are only available for events occurring on or after November 7, 2024. Extremely recent events (occurring within the past 12 hours) may not be available via this endpoint. Up to three years of consent logs will be available via the endpoint.
   * @see /api/consent/#consenteventsget
   */
  consentEventsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
  }) => Promise<ConsentEventsGetResponse>;

  /**
   * List a historical log of user consent events
   */
  itemActivityList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token?: AccessToken;
    /** Cursor used for pagination. */
    cursor?: string;
    count?: number;
  }) => Promise<ItemActivityListResponse>;

  /**
   * List a user’s connected applications
   */
  itemApplicationList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token?: AccessTokenNullable;
  }) => Promise<ItemApplicationListResponse>;

  /**
   * Unlink a user’s connected application. On an unlink request, Plaid will immediately revoke the Application’s access to the User’s data.  The User will have to redo the OAuth authentication process in order to restore functionality.  This endpoint only removes ongoing data access permissions, therefore the User will need to reach out to the Application itself in order to disable and delete their account and delete any data that the Application already received (if the Application does not do so by default).  This endpoint should be called in real time as the User is unlinking an Application, and should not be batched in order to ensure that the change is reflected as soon as possible.
   * @see none
   */
  itemApplicationUnlink: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    application_id: ApplicationId;
  }) => Promise<ItemApplicationUnlinkResponse>;

  /**
   * Enable consumers to update product access on selected accounts for an application.
   */
  itemApplicationScopesUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    application_id: ApplicationId;
    scopes: Scopes;
    state?: ScopesState;
    context: ScopesContext;
  }) => Promise<ItemApplicationScopesUpdateResponse>;

  /**
   * Allows financial institutions to retrieve information about Plaid clients for the purpose of building control-tower experiences
   */
  applicationGet: (input: {
    client_id: ApiClientId;
    secret: ApiSecret;
    application_id: ApplicationId;
  }) => Promise<ApplicationGetResponse>;

  /**
   * Returns information about the status of an Item.
   * @see /api/items/#itemget
   */
  itemGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
  }) => Promise<ItemGetResponse>;

  /**
   * This endpoint returns user permissioned account data, including identity and Item access tokens, for use with [Plaid Layer](https://plaid.com/docs/layer). Note that end users are permitted to edit the prefilled identity data in the Link flow before sharing it with you; you should treat any identity data returned by this endpoint as user-submitted, unverified data. For a verification layer, you can add [Identity Verification](https://plaid.com/docs/identity-verification/) to your flow, or check the submitted identity data against bank account data from linked accounts using [Identity Match](https://plaid.com/docs/identity/#identity-match).
   * @see /api/products/layer/#user_accountsessionget
   */
  userAccountSessionGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The public token generated by the end user Layer session. */
    public_token: string;
  }) => Promise<UserAccountSessionGetResponse>;

  /**
   * This endpoint allows sending client-specific events related to Layer sessions for analytics and tracking purposes.
   * @see /api/products/layer/#user_accountsessioneventsend
   */
  userAccountSessionEventSend: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Optional cohort identifier for the user session. */
    cohort_id?: string;
    /** The Link session identifier. */
    link_session_id: string;
    event: UserAccountSessionEvent;
  }) => Promise<UserAccountSessionEventSendResponse>;

  /**
   * The `/profile/network_status/get` endpoint can be used to check whether Plaid has a matching profile for the user.
   * @see /api/profile/#networkstatusget
   */
  profileNetworkStatusGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user: NetworkStatusGetUser;
  }) => Promise<ProfileNetworkStatusGetResponse>;

  /**
   * The `/network/status/get` endpoint can be used to check whether Plaid has a matching profile for the user. This is useful for determining if a user is eligible for a streamlined experience, such as Layer. To access this endpoint, contact your Plaid Account Manager.  Note: it is strongly recommended to check for Layer eligibility in the frontend. `/network/status/get` should only be used for checking Layer eligibility if a frontend check is not possible for your use case. For instructions on performing a frontend eligibility check, see the [Layer documentation](https://plaid.com/docs/layer/#integration-overview).
   * @see /api/network/#networkstatusget
   */
  networkStatusGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user: NetworkStatusGetUser;
    /** The id of a template defined in Plaid Dashboard. This field is used if you have additional criteria that you want to check against (e.g. Layer eligibility). */
    template_id?: string;
  }) => Promise<NetworkStatusGetResponse>;

  /**
   * The `/auth/get` endpoint returns the bank account and bank identification numbers (such as routing numbers, for US accounts) associated with an Item's checking, savings, and cash management accounts, along with high-level account data and balances when available.  Versioning note: In API version 2017-03-08, the schema of the `numbers` object returned by this endpoint is substantially different. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2018-05-22).
   * @see /api/products/auth/#authget
   */
  authGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    options?: AuthGetRequestOptions;
  }) => Promise<AuthGetResponse>;

  /**
   * The `/auth/verify` endpoint verifies bank account and routing numbers and (optionally) account owner names against Plaid's database via [Database Auth](https://plaid.com/docs/auth/coverage/database-auth/). It can be used to verify account numbers that were not collected via the Plaid Link flow.  This endpoint is currently in Early Availability; contact Sales or your Plaid account manager to request access.
   * @see /api/products/auth/#authverify
   */
  authVerify: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Account owner's legal name */
    legal_name?: string | null;
    numbers: AuthVerifyRequestNumbers;
  }) => Promise<AuthVerifyResponse>;

  /**
   * Note: All new implementations are encouraged to use `/transactions/sync` rather than `/transactions/get`. `/transactions/sync` provides the same functionality as `/transactions/get` and improves developer ease-of-use for handling transactions updates. The `/transactions/get` endpoint allows developers to receive user-authorized transaction data for credit, depository, and some loan-type accounts (only those with account subtype `student`; coverage may be limited). For transaction history from investments accounts, use the [Investments endpoint](https://plaid.com/docs/api/products/investments/) instead. Transaction data is standardized across financial institutions, and in many cases transactions are linked to a clean name, entity type, location, and category. Similarly, account data is standardized and returned with a clean name, number, balance, and other meta information where available. Transactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions). Due to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `offset` parameters in conjunction with the `total_transactions` response body field to fetch all available transactions. Data returned by `/transactions/get` will be the data available for the Item as of the most recent successful check for new transactions. Plaid typically checks for new data multiple times a day, but these checks may occur less frequently, such as once a day, depending on the institution. To find out when the Item was last updated, use the [Item Debugger](https://plaid.com/docs/account/activity/#troubleshooting-with-item-debugger) or call `/item/get`; the `item.status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, you can use the `/transactions/refresh` endpoint.   Note that data may not be immediately available to `/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `transactions`, or upon the first call to `/transactions/get`, if it wasn't. To be alerted when transaction data is ready to be fetched, listen for the [`INITIAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#initial_update) and [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhooks. If no transaction history is ready when `/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.
   * @see /api/products/transactions/#transactionsget
   */
  transactionsGet: (input: {
    client_id?: ApiClientId;
    options?: TransactionsGetRequestOptions;
    access_token: AccessToken;
    secret?: ApiSecret;
    /** The earliest date for which data should be returned. Dates should be formatted as YYYY-MM-DD. */
    start_date: string;
    /** The latest date for which data should be returned. Dates should be formatted as YYYY-MM-DD. */
    end_date: string;
  }) => Promise<TransactionsGetResponse>;

  /**
   * `/transactions/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for an Item. The on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Transactions-enabled Item. The Item must already have Transactions added as a product in order to call `/transactions/refresh`.  If changes to transactions are discovered after calling `/transactions/refresh`, Plaid will fire a webhook: for `/transactions/sync` users, [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) will be fired if there are any transactions updated, added, or removed. For users of both `/transactions/sync` and `/transactions/get`, [`TRANSACTIONS_REMOVED`](https://plaid.com/docs/api/products/transactions/#transactions_removed) will be fired if any removed transactions are detected, and [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/transactions/#default_update) will be fired if any new transactions are detected. New transactions can be fetched by calling `/transactions/get` or `/transactions/sync`.  Note that the `/transactions/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.  As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.  `/transactions/refresh` is offered as an optional add-on to Transactions and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.
   * @see /api/products/transactions/#transactionsrefresh
   */
  transactionsRefresh: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
  }) => Promise<TransactionsRefreshResponse>;

  /**
   * Use the `/sandbox/transactions/create` endpoint to create new transactions for an existing Item. This endpoint can be used to add up to 10 transactions to any Item at a time.  This endpoint can only be used with Items that were created in the Sandbox environment using the `user_transactions_dynamic` test user. You can use this to add transactions to test the `/transactions/get` and `/transactions/sync` endpoints.
   * @see /api/sandbox/#sandboxtransactionscreate
   */
  sandboxTransactionsCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** List of transactions to be added */
    transactions: (CustomSandboxTransaction)[];
  }) => Promise<SandboxTransactionsCreateResponse>;

  /**
   * `/cashflow_report/refresh` is an endpoint that initiates an on-demand extraction to fetch the newest transactions for an item (given an `item_id`). The item must already have Cashflow Report added as a product in order to call `/cashflow_report/refresh`.  After calling `/cashflow_report/refresh`, Plaid will fire a webhook `CASHFLOW_REPORT_READY` alerting clients that new transactions data can then be ingested via `/cashflow_report/get` or the webhook will contain an error code informing there was an error in refreshing transactions data.  Note that the `/cashflow_report/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.  As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but up to 30 seconds or more). If you encounter errors, you may find it necessary to adjust your timeout period for requests.
   * @see /api/products/transactions/#cashflowReportRefresh
   */
  cashflowReportRefresh: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
    /** Number of days to retrieve transactions data for (1 to 730) */
    days_requested: number;
  }) => Promise<CashflowReportRefreshResponse>;

  /**
   * The `/cashflow_report/get` endpoint retrieves transactions data associated with an item. Transactions data is standardized across financial institutions. Transactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift. Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions). Due to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `cursor` parameters in conjunction with the `has_more` response body field to fetch all available transactions. Note that data isn't likely to be immediately available to `/cashflow_report/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `cashflow_report`, or if it wasn't, upon the first call to `/cashflow_report/refresh`. To be alerted when transaction data is ready to be fetched, listen for the `CASHFLOW_REPORT_READY` webhook.
   * @see /api/products/transactions/#cashflowReportGet
   */
  cashflowReportGet: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
    /** Number of days to retrieve transactions data for (1 to 730) */
    days_requested: number;
    /** Number of transactions to fetch per call */
    count?: number;
    /** The cursor value represents the last update requested. Pass in the empty string "" in the first call. */
    cursor?: string;
    options?: CashflowReportGetRequestOptions;
  }) => Promise<CashflowReportGetResponse>;

  /**
   * The `/cashflow_report/transactions/get` endpoint retrieves transactions data associated with an item. Transactions data is standardized across financial institutions. Transactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift. Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions). Due to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `cursor` parameters in conjunction with the `has_more` response body field to fetch all available transactions. Note that data isn't likely to be immediately available to `/cashflow_report/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `cashflow_report`, or if it wasn't, upon the first call to `/cashflow_report/refresh`. To be alerted when transaction data is ready to be fetched, listen for the `CASHFLOW_REPORT_READY` webhook.
   * @see /api/products/transactions/#cashflowReportTransactionsGet
   */
  cashflowReportTransactionsGet: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
    /** Number of transactions to fetch per call */
    count?: number;
    /** The cursor value represents the last update requested. Pass in the empty string "" in the first call. */
    cursor?: string;
    options?: CashflowReportTransactionsGetRequestOptions;
  }) => Promise<CashflowReportTransactionsGetResponse>;

  /**
   * The `/cashflow_report/insights/get` endpoint retrieves insights data associated with an item. Insights are only calculated on credit and depository accounts.
   * @see /api/products/transactions/#cashflowReportInsightsGet
   */
  cashflowReportInsightsGet: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
  }) => Promise<CashflowReportInsightsGetResponse>;

  /**
   * The `/transactions/recurring/get` endpoint allows developers to receive a summary of the recurring outflow and inflow streams (expenses and deposits) from a user’s checking, savings or credit card accounts. Additionally, Plaid provides key insights about each recurring stream including the category, merchant, last amount, and more. Developers can use these insights to build tools and experiences that help their users better manage cash flow, monitor subscriptions, reduce spend, and stay on track with bill payments.  This endpoint is offered as an add-on to Transactions. To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.  This endpoint can only be called on an Item that has already been initialized with Transactions (either during Link, by specifying it in `/link/token/create`; or after Link, by calling `/transactions/get` or `/transactions/sync`).  When using Recurring Transactions, for best results, make sure to use the [`days_requested`](https://plaid.com/docs/api/link/#link-token-create-request-transactions-days-requested) parameter to request at least 180 days of history when initializing Items with Transactions. Once all historical transactions have been fetched, call `/transactions/recurring/get` to receive the Recurring Transactions streams and subscribe to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook. To know when historical transactions have been fetched, if you are using `/transactions/sync` listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#SyncUpdatesAvailableWebhook-historical-update-complete) webhook and check that the `historical_update_complete` field in the payload is `true`. If using `/transactions/get`, listen for the [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhook.  After the initial call, you can call `/transactions/recurring/get` endpoint at any point in the future to retrieve the latest summary of recurring streams. Listen to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook to be notified when new updates are available.
   * @see /api/products/transactions/#transactionsrecurringget
   */
  transactionsRecurringGet: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
    options?: TransactionsRecurringGetRequestOptions;
    /** An optional list of `account_ids` to retrieve for the Item. Retrieves all active accounts on item if no `account_id`s are provided.  Note: An error will be returned if a provided `account_id` is not associated with the Item. */
    account_ids?: (string)[];
  }) => Promise<TransactionsRecurringGetResponse>;

  /**
   * The `/transactions/sync` endpoint retrieves transactions associated with an Item and can fetch updates using a cursor to track which updates have already been seen.  For important instructions on integrating with `/transactions/sync`, see the [Transactions integration overview](https://plaid.com/docs/transactions/#integration-overview). If you are migrating from an existing integration using `/transactions/get`, see the [Transactions Sync migration guide](https://plaid.com/docs/transactions/sync-migration/).  This endpoint supports `credit`, `depository`, and some `loan`-type accounts (only those with account subtype `student`). For `investments` accounts, use `/investments/transactions/get` instead.  When retrieving paginated updates, track both the `next_cursor` from the latest response and the original cursor from the first call in which `has_more` was `true`; if a call to `/transactions/sync` fails when retrieving a paginated update (e.g due to the [`TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION`](https://plaid.com/docs/errors/transactions/#transactions_sync_mutation_during_pagination) error), the entire pagination request loop must be restarted beginning with the cursor for the first page of the update, rather than retrying only the single request that failed.  If transactions data is not yet available for the Item, which can happen if the Item was not initialized with transactions during the `/link/token/create` call or if `/transactions/sync` was called within a few seconds of Item creation, `/transactions/sync` will return empty transactions arrays.  Plaid typically checks for new transactions data between one and four times per day, depending on the institution. To find out when transactions were last updated for an Item, use the [Item Debugger](https://plaid.com/docs/account/activity/#troubleshooting-with-item-debugger) or call `/item/get`; the `item.status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, use the `/transactions/refresh` endpoint.  To be alerted when new transactions are available, listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) webhook.
   * @see /api/products/transactions/#transactionssync
   */
  transactionsSync: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
    /** The cursor value represents the last update requested. Providing it will cause the response to only return changes after this update. If omitted, the entire history of updates will be returned, starting with the first-added transactions on the Item. The cursor also accepts the special value of `"now"`, which can be used to fast-forward the cursor as part of migrating an existing Item from `/transactions/get` to `/transactions/sync`. For more information, see the [Transactions sync migration guide](https://plaid.com/docs/transactions/sync-migration/). Note that using the `"now"` value is not supported for any use case other than migrating existing Items from `/transactions/get`.  The upper-bound length of this cursor is 256 characters of base64. */
    cursor?: string;
    /** The number of transaction updates to fetch. */
    count?: number;
    options?: TransactionsSyncRequestOptions;
  }) => Promise<TransactionsSyncResponse>;

  /**
   * The `/transactions/enrich` endpoint enriches raw transaction data generated by your own banking products or retrieved from other non-Plaid sources.
   * @see /api/products/enrich/#transactionsenrich
   */
  transactionsEnrich: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The account type for the requested transactions (either `depository` or `credit`). */
    account_type: string;
    /** An array of transaction objects to be enriched by Plaid. Maximum of 100 transactions per request. */
    transactions: (ClientProvidedTransaction)[];
    options?: TransactionsEnrichRequestOptions;
  }) => Promise<TransactionsEnrichResponse>;

  /**
   * `/user/transactions/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for a User using the Transactions bundle. This bundle refreshes only the Transactions product data. This endpoint is for clients who use the Transactions Insights bundle and want to proactively update all linked Items under a user. The refresh may succeed or fail on a per-Item basis. Use the `results` array in the response to understand the outcome for each Item.  This endpoint is distinct from `/transactions/refresh`, which triggers a refresh for a single Item. Use `/user/transactions/refresh` to target all Items for a user instead.
   * @see /api/products/transactions/#usertransactionsrefresh
   */
  userTransactionsRefresh: (input: {
    /** A Plaid-generated ID that identifies the end user. */
    user_id: string;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<UserTransactionsRefreshResponse>;

  /**
   * `/user/financial_data/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for a User using the Financial Insights bundle. This bundle refreshes the Transactions, Investments, and Liabilities product data. This endpoint is for clients who use the Transactions Insights bundle and want to proactively update all linked Items under a user. The refresh may succeed or fail on a per-Item basis. Use the `results` array in the response to understand the outcome for each Item.  This endpoint is distinct from `/transactions/refresh`, which triggers a refresh for a single Item. Use `/user/financial_data/refresh` to target all Items for a user instead.
   * @see /api/products/transactions/#userfinancialdatarefresh
   */
  userFinancialDataRefresh: (input: {
    /** A Plaid-generated ID that identifies the end user. */
    user_id: string;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<UserFinancialDataRefreshResponse>;

  /**
   * Returns a JSON response containing details on all financial institutions currently supported by Plaid. Because Plaid supports thousands of institutions, results are paginated.  If there is no overlap between an institution’s enabled products and a client’s enabled products, then the institution will be filtered out from the response. As a result, the number of institutions returned may not match the count specified in the call.
   * @see /api/institutions/#institutionsget
   */
  institutionsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The total number of Institutions to return. */
    count: number;
    /** The number of Institutions to skip. */
    offset: number;
    /** Specify which country or countries to include institutions from, using the ISO-3166-1 alpha-2 country code standard.  In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.  */
    country_codes: (CountryCode)[];
    options?: InstitutionsGetRequestOptions;
  }) => Promise<InstitutionsGetResponse>;

  /**
   * Returns a JSON response containing details for institutions that match the query parameters, up to a maximum of ten institutions per query.  Versioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` parameters to authenticate to this endpoint. The `public_key` parameter has since been deprecated; all customers are encouraged to use `client_id` and `secret` instead. 
   * @see /api/institutions/#institutionssearch
   */
  institutionsSearch: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The search query. Institutions with names matching the query are returned */
    query: string;
    /** Filter the Institutions based on whether they support all products listed in `products`. Provide `null` to get institutions regardless of supported products. Note that when `auth` is specified as a product, if you are enabled for Instant Match or Automated Micro-deposits, institutions that support those products will be returned even if `auth` is not present in their product array. To search for Transfer support, use `auth`; to search for Signal Transaction Scores support, use `balance`. */
    products?: (Products)[] | null;
    /** Specify which country or countries to include institutions from, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.  */
    country_codes: (CountryCode)[];
    options?: InstitutionsSearchRequestOptions;
  }) => Promise<InstitutionsSearchResponse>;

  /**
   * Returns a JSON response containing details on a specified financial institution currently supported by Plaid.  Versioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` to authenticate to this endpoint. The `public_key` has been deprecated; all customers are encouraged to use `client_id` and `secret` instead. 
   * @see /api/institutions/#institutionsget_by_id
   */
  institutionsGetById: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the institution to get details about */
    institution_id: string;
    /** Specify which country or countries to include institutions from, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.  */
    country_codes: (CountryCode)[];
    options?: InstitutionsGetByIdRequestOptions;
  }) => Promise<InstitutionsGetByIdResponse>;

  /**
   * The `/item/remove` endpoint allows you to remove an Item. Once removed, the `access_token`, as well as any processor tokens or bank account tokens associated with the Item, is no longer valid and cannot be used to access any data that was associated with the Item.  Calling `/item/remove` is a recommended best practice when offboarding users or if a user chooses to disconnect an account linked via Plaid. For subscription products, such as Transactions, Liabilities, and Investments, calling `/item/remove` is required to end subscription billing for the Item, unless the end user revoked permission (e.g. via [https://my.plaid.com/](https://my.plaid.com/)). For more details, see [Subscription fee model](https://plaid.com/docs/account/billing/#subscription-fee).  On a Trial plan, calling `/item/remove` does not impact the number of remaining Trial Items (bank connections) you have available.  Removing an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove access to them specifically using the `/asset_report/remove` endpoint.  Also note that for certain OAuth-based institutions, an Item removed via `/item/remove` may still show as an active connection in the institution's OAuth permission manager.  API versions 2019-05-29 and earlier return a `removed` boolean as part of the response.
   * @see /api/items/#itemremove
   */
  itemRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    reason_code?: ItemRemoveReasonCode;
    /** Additional context or details about the reason for removing the item. Personally identifiable information, such as an email address or phone number, should not be included in the `reason_note`. */
    reason_note?: string | null;
  }) => Promise<ItemRemoveResponse>;

  /**
   * The `/item/products/terminate` endpoint allows you to terminate an Item. Once terminated, the `access_token` associated with the Item is no longer valid, billing for the Item's products is ended, and relevant webhooks are fired.  `/item/products/terminate` is the recommended way to offboard users or disconnect accounts linked via Plaid.
   * @see /api/items/#itemproductsterminate
   */
  itemProductsTerminate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    reason_code: ItemProductsTerminateReasonCode;
    /** Additional context or details about the reason for terminating products on the Item. Personally identifiable information, such as an email address or phone number, should not be included in the `reason_note`. */
    reason_note?: string | null;
  }) => Promise<ItemProductsTerminateResponse>;

  /**
   * Use this endpoint to create a fraud report and terminate the associated Item. The `access_token` associated with the Item will be deactivated and billing for the Item's products will be ended.  This endpoint allows you to report various types of fraud incidents including account takeovers, identity fraud, unauthorized transactions, and other security events. The reported data helps improve fraud detection models and provides valuable feedback to enhance the overall security of the Plaid network. Reports can be created for confirmed incidents that have been fully investigated, or for suspected incidents that require further review. You can associate reports with specific users, sessions, or transactions to provide comprehensive context about the incident.
   * @see /api/items/#itemhandlefraudreport
   */
  itemHandleFraudReport: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The Plaid User ID associated with the report. */
    user_id?: string | null;
    incident_event?: ProtectIncidentEvent;
    report_confidence: ProtectReportConfidence;
    report_type: ProtectReportType;
    report_source: ProtectReportSource;
    bank_account?: ProtectBankAccount;
    /** Must be a valid ACH return code (e.g. `R01`), required if `report_type` is `ACH_RETURN`. */
    ach_return_code?: string | null;
    /** Additional context or details about the report, required if `report_type` is `OTHER`. */
    notes?: string | null;
  }) => Promise<ItemHandleFraudReportResponse>;

  /**
   * The `/accounts/get` endpoint can be used to retrieve a list of accounts associated with any linked Item. Plaid will only return active bank accounts — that is, accounts that are not closed and are capable of carrying a balance. To return new accounts that were created after the user linked their Item, you can listen for the [`NEW_ACCOUNTS_AVAILABLE`](https://plaid.com/docs/api/items/#new_accounts_available) webhook and then use Link's [update mode](https://plaid.com/docs/link/update-mode/) to request that the user share this new account with you.  `/accounts/get` is free to use and retrieves cached information, rather than extracting fresh information from the institution. The balance returned will reflect the balance at the time of the last successful Item update. If the Item is enabled for a regularly updating product, such as Transactions, Investments, or Liabilities, the balance will typically update about once a day, as long as the Item is healthy. If the Item is enabled only for products that do not frequently update, such as Auth or Identity, balance data may be much older.  For realtime balance information, use the paid endpoints `/accounts/balance/get` or `/signal/evaluate` instead.
   * @see /api/accounts/#accountsget
   */
  accountsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    options?: AccountsGetRequestOptions;
  }) => Promise<AccountsGetResponse>;

  /**
   * Send a request to the `/categories/get` endpoint to get detailed information on legacy categories returned by Plaid. This endpoint does not require authentication.  All implementations are recommended to [use the newer `personal_finance_category` taxonomy](https://plaid.com/docs/transactions/pfc-migration/) instead of the legacy `category` taxonomy supported by this endpoint.
   * @see /api/products/transactions/#categoriesget
   */
  categoriesGet: (input: {
    body: CategoriesGetRequest;
  }) => Promise<CategoriesGetResponse>;

  /**
   * Use the `/sandbox/processor_token/create` endpoint to create a valid `processor_token` for an arbitrary institution ID and test credentials. The created `processor_token` corresponds to a new Sandbox Item. You can then use this `processor_token` with the `/processor/` API endpoints in Sandbox. You can also use `/sandbox/processor_token/create` with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data.
   * @see /api/sandbox/#sandboxprocessor_tokencreate
   */
  sandboxProcessorTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the institution the Item will be associated with */
    institution_id: string;
    options?: SandboxProcessorTokenCreateRequestOptions;
  }) => Promise<SandboxProcessorTokenCreateResponse>;

  /**
   * Use the `/sandbox/public_token/create` endpoint to create a valid `public_token`  for an arbitrary institution ID, initial products, and test credentials. The created `public_token` maps to a new Sandbox Item. You can then call `/item/public_token/exchange` to exchange the `public_token` for an `access_token` and perform all API actions. `/sandbox/public_token/create` can also be used with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data, or with Plaid's [pre-populated Sandbox test accounts](https://plaid.com/docs/sandbox/test-credentials/).
   * @see /api/sandbox/#sandboxpublic_tokencreate
   */
  sandboxPublicTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the institution the Item will be associated with */
    institution_id: string;
    /** The products to initially pull for the Item. May be any products that the specified `institution_id` supports. This array may not be empty. */
    initial_products: (Products)[];
    options?: SandboxPublicTokenCreateRequestOptions;
    user_token?: UserToken;
    user_id?: NewUserId;
  }) => Promise<SandboxPublicTokenCreateResponse>;

  /**
   * The `/sandbox/item/fire_webhook` endpoint is used to test that code correctly handles webhooks. This endpoint can trigger the following webhooks:  `DEFAULT_UPDATE`: Webhook to be fired for a given Sandbox Item simulating a default update event for the respective product as specified with the `webhook_type` in the request body. Valid Sandbox `DEFAULT_UPDATE` webhook types include: `AUTH`, `IDENTITY`, `TRANSACTIONS`, `INVESTMENTS_TRANSACTIONS`, `LIABILITIES`, `HOLDINGS`. If the Item does not support the product, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.  `NEW_ACCOUNTS_AVAILABLE`: Fired to indicate that a new account is available on the Item and you can launch update mode to request access to it.  `SMS_MICRODEPOSITS_VERIFICATION`: Fired when a given same day micro-deposit item is verified via SMS verification.  `LOGIN_REPAIRED`: Fired when an Item recovers from the `ITEM_LOGIN_REQUIRED` without the user going through update mode in your app.  `PENDING_DISCONNECT`: Fired when an Item will stop working in the near future (e.g. due to a planned bank migration) and must be sent through update mode to continue working.  `RECURRING_TRANSACTIONS_UPDATE`: Recurring Transactions webhook to be fired for a given Sandbox Item. If the Item does not support Recurring Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.  `SYNC_UPDATES_AVAILABLE`: Transactions webhook to be fired for a given Sandbox Item.  If the Item does not support Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.  `PRODUCT_READY`: Assets webhook to be fired when a given asset report has been successfully generated. If the Item does not support Assets, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.  `ERROR`: Assets webhook to be fired when asset report generation has failed. If the Item does not support Assets, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.  `USER_PERMISSION_REVOKED`: Indicates an end user has revoked the permission that they previously granted to access an Item. May not always fire upon revocation, as some institutions’ consent portals do not trigger this webhook. Upon receiving this webhook, it is recommended to delete any stored data from Plaid associated with the account or Item.  `USER_ACCOUNT_REVOKED`: Fired when an end user has revoked access to their account on the Data Provider's portal. This webhook is currently sent only for PNC Items, but may be sent in the future for other financial institutions. Upon receiving this webhook, it is recommended to delete any stored data from Plaid associated with the account or Item.  Note that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production (except for webhooks of type `TRANSFER`).
   * @see /api/sandbox/#sandboxitemfire_webhook
   */
  sandboxItemFireWebhook: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    webhook_type?: WebhookType;
    /** The webhook codes that can be fired by this test endpoint. */
    webhook_code: "DEFAULT_UPDATE" | "NEW_ACCOUNTS_AVAILABLE" | "SMS_MICRODEPOSITS_VERIFICATION" | "AUTHORIZATION_GRANTED" | "USER_PERMISSION_REVOKED" | "USER_ACCOUNT_REVOKED" | "PENDING_DISCONNECT" | "RECURRING_TRANSACTIONS_UPDATE" | "LOGIN_REPAIRED" | "SYNC_UPDATES_AVAILABLE" | "PRODUCT_READY" | "ERROR";
  }) => Promise<SandboxItemFireWebhookResponse>;

  /**
   * The `/accounts/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints, such as `/accounts/get`, return a balance object,  `/accounts/balance/get` forces the available and current balance fields to be refreshed rather than cached. This endpoint can be used for existing Items that were added via any of Plaid’s other products. This endpoint can be used as long as Link has been initialized with any other product, `balance` itself is not a product that can be used to initialize Link. As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.  Note: If you are getting real-time balance for the purpose of assessing the return risk of a proposed ACH transaction, it is recommended to use `/signal/evaluate` instead of `/accounts/balance/get`. `/signal/evaluate` returns the same real-time balance information and also provides access to Signal Rules, which provides no-code transaction business logic configuration, backtesting and recommendations for tuning your transaction acceptance logic, and the ability to easily switch between Balance and Signal Transaction Scores as needed for ultra-low-latency, ML-powered risk assessments. For more details, see the [Balance documentation](/docs/balance/#balance-integration-options).
   * @see /api/products/signal/#accountsbalanceget
   */
  accountsBalanceGet: (input: {
    access_token: AccessToken;
    secret?: ApiSecret;
    client_id?: ApiClientId;
    options?: AccountsBalanceGetRequestOptions;
  }) => Promise<AccountsGetResponse>;

  /**
   * The `/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses. Only name data is guaranteed to be returned; other fields will be empty arrays if not provided by the institution.  Note: In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29).
   * @see /api/products/identity/#identityget
   */
  identityGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    options?: IdentityGetRequestOptions;
  }) => Promise<IdentityGetResponse>;

  /**
   * Use `/identity/documents/uploads/get` to retrieve identity details when using [Identity Document Upload](https://plaid.com/docs/identity/identity-document-upload/).
   * @see /api/products/identity/#identitydocumentsuploadsget
   */
  identityDocumentsUploadsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    options?: IdentityDocumentsUploadsGetRequestOptions;
  }) => Promise<IdentityDocumentsUploadsGetResponse>;

  /**
   * The `/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.  Fields within the `balances` object will always be null when retrieved by `/identity/match`. Instead, use the free `/accounts/get` endpoint to request balance cached data, or `/accounts/balance/get` or `/signal/evaluate` for real-time data.
   * @see /api/products/identity/#identitymatch
   */
  identityMatch: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    user?: IdentityMatchUser;
    options?: IdentityMatchRequestOptions;
  }) => Promise<IdentityMatchResponse>;

  /**
   * `/identity/refresh` is an optional endpoint for users of the Identity product. It initiates an on-demand extraction to fetch the most up to date Identity information from the Financial Institution. This on-demand extraction takes place in addition to the periodic extractions that automatically occur for any Identity-enabled Item. If changes to Identity are discovered after calling `/identity/refresh`, Plaid will fire a webhook [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/identity/#default_update).  As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.  `/identity/refresh` is offered as an add-on to Identity and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.
   * @see /api/products/identity/#identityrefresh
   */
  identityRefresh: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
  }) => Promise<IdentityRefreshResponse>;

  /**
   * The `/dashboard_user/get` endpoint provides details (such as email address) about a specific Dashboard user based on the `dashboard_user_id` field, which is returned in the `audit_trail` object of certain Monitor and Beacon endpoints. This can be used to identify the specific reviewer who performed a Dashboard action.
   * @see /api/kyc-aml-users/#dashboard_userget
   */
  dashboardUserGet: (input: {
    dashboard_user_id: DashboardUserId;
    secret?: ApiSecret;
    client_id?: ApiClientId;
  }) => Promise<DashboardUserGetResponse>;

  /**
   * The `/dashboard_user/list` endpoint provides details (such as email address) all Dashboard users associated with your account. This can use used to audit or track the list of reviewers for Monitor, Beacon, and Identity Verification products.
   * @see /api/kyc-aml-users/#dashboard_userlist
   */
  dashboardUserList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    cursor?: Cursor;
  }) => Promise<DashboardUserListResponse>;

  /**
   * Create a new Identity Verification for the user specified by the `client_user_id` and/or `user_id` field. At least one of these two fields must be provided. The requirements and behavior of the verification are determined by the `template_id` provided. If `user_id` is provided, there must be an associated user otherwise an error will be returned.   If you don't know whether an active Identity Verification exists for a given `client_user_id` and/or `user_id`, you can specify `"is_idempotent": true` in the request body. With idempotency enabled, a new Identity Verification will only be created if one does not already exist for the associated `client_user_id` and/or `user_id`, and `template_id`. If an Identity Verification is found, it will be returned unmodified with a `200 OK` HTTP status code.   If `user_id` is not provided, you can also use this endpoint to supply information you already have collected about the user; if any of these fields are specified, the screens prompting the user to enter them will be skipped during the Link flow. If `user_id` is provided, user information can not be included in the request body. Please use the `/user/update` endpoint to update user data instead. 
   * @see /api/products/identity-verification/#identity_verificationcreate
   */
  identityVerificationCreate: (input: {
    client_user_id?: ClientUserId;
    user_id?: PlaidUserId;
    /** A flag specifying whether you would like Plaid to expose a shareable URL for the verification being created. */
    is_shareable: boolean;
    template_id: IdentityVerificationTemplateId;
    gave_consent: IdentityVerificationConsent;
    user?: IdentityVerificationCreateRequestUser;
    client_id?: ApiClientId;
    secret?: ApiSecret;
    is_idempotent?: IdempotencyFlag;
  }) => Promise<IdentityVerificationCreateResponse>;

  /**
   * Retrieve a previously created Identity Verification.
   * @see /api/products/identity-verification/#identity_verificationget
   */
  identityVerificationGet: (input: {
    identity_verification_id: IdentityVerificationId;
    secret?: ApiSecret;
    client_id?: ApiClientId;
  }) => Promise<IdentityVerificationGetResponse>;

  /**
   * Filter and list Identity Verifications created by your account
   * @see /api/products/identity-verification/#identity_verificationlist
   */
  identityVerificationList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    template_id: IdentityVerificationTemplateId;
    client_user_id?: ClientUserId;
    /** A unique user identifier, created by calling `/user/create`. Either a `user_id` or the `client_user_id` must be provided. The `user_id` may only be used instead of the `client_user_id` if you were not a pre-existing user of `/user/create` as of December 10, 2025; for more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis). If both this field and the `client_user_id` are present in the request, the `user_id` must have been created from the provided `client_user_id`. */
    user_id?: PlaidUserId | null;
    cursor?: Cursor;
  }) => Promise<IdentityVerificationListResponse>;

  /**
   * Allow a customer to retry their Identity Verification
   * @see /api/products/identity-verification/#identity_verificationretry
   */
  identityVerificationRetry: (input: {
    client_user_id: ClientUserId;
    template_id: IdentityVerificationTemplateId;
    strategy: Strategy;
    user?: IdentityVerificationRequestUser;
    steps?: IdentityVerificationRetryRequestStepsObject;
    /** A flag specifying whether you would like Plaid to expose a shareable URL for the verification being retried. If a value for this flag is not specified, the `is_shareable` setting from the original verification attempt will be used. */
    is_shareable?: boolean | null;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<IdentityVerificationRetryResponse>;

  /**
   * Create a new entity watchlist screening to check your customer against watchlists defined in the associated entity watchlist program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.
   * @see /api/products/monitor/#watchlist_screeningentitycreate
   */
  watchlistScreeningEntityCreate: (input: {
    search_terms: EntityWatchlistSearchTerms;
    client_user_id?: ClientUserId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<WatchlistScreeningEntityCreateResponse>;

  /**
   * Retrieve an entity watchlist screening.
   * @see /api/products/monitor/#watchlist_screeningentityget
   */
  watchlistScreeningEntityGet: (input: {
    entity_watchlist_screening_id: EntityWatchlistScreeningId;
    secret?: ApiSecret;
    client_id?: ApiClientId;
  }) => Promise<WatchlistScreeningEntityGetResponse>;

  /**
   * List all changes to the entity watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.
   * @see /api/products/monitor/#watchlist_screeningentityhistorylist
   */
  watchlistScreeningEntityHistoryList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    entity_watchlist_screening_id: EntityWatchlistScreeningId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningEntityHistoryListResponse>;

  /**
   * List all hits for the entity watchlist screening.
   * @see /api/products/monitor/#watchlist_screeningentityhitlist
   */
  watchlistScreeningEntityHitList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    entity_watchlist_screening_id: EntityWatchlistScreeningId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningEntityHitListResponse>;

  /**
   * List all entity screenings.
   * @see /api/products/monitor/#watchlist_screeningentitylist
   */
  watchlistScreeningEntityList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    entity_watchlist_program_id: EntityWatchlistProgramId;
    client_user_id?: ClientUserId;
    status?: WatchlistScreeningStatus;
    assignee?: DashboardUserId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningEntityListResponse>;

  /**
   * Get an entity watchlist screening program
   * @see /api/products/monitor/#watchlist_screeningentityprogramget
   */
  watchlistScreeningEntityProgramGet: (input: {
    entity_watchlist_program_id: EntityWatchlistProgramId;
    secret?: ApiSecret;
    client_id?: ApiClientId;
  }) => Promise<WatchlistScreeningEntityProgramGetResponse>;

  /**
   * List all entity watchlist screening programs
   * @see /api/products/monitor/#watchlist_screeningentityprogramlist
   */
  watchlistScreeningEntityProgramList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningEntityProgramListResponse>;

  /**
   * Create a review for an entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.
   * @see /api/products/monitor/#watchlist_screeningentityreviewcreate
   */
  watchlistScreeningEntityReviewCreate: (input: {
    /** Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected. */
    confirmed_hits: (EntityWatchlistScreeningHitId)[];
    /** Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed. */
    dismissed_hits: (EntityWatchlistScreeningHitId)[];
    comment?: ReviewComment;
    client_id?: ApiClientId;
    secret?: ApiSecret;
    entity_watchlist_screening_id: EntityWatchlistScreeningId;
  }) => Promise<WatchlistScreeningEntityReviewCreateResponse>;

  /**
   * List all reviews for a particular entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.
   * @see /api/products/monitor/#watchlist_screeningentityreviewlist
   */
  watchlistScreeningEntityReviewList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    entity_watchlist_screening_id: EntityWatchlistScreeningId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningEntityReviewListResponse>;

  /**
   * Update an entity watchlist screening.
   * @see /api/products/monitor/#watchlist_screeningentityupdate
   */
  watchlistScreeningEntityUpdate: (input: {
    entity_watchlist_screening_id: EntityWatchlistScreeningId;
    search_terms?: UpdateEntityScreeningRequestSearchTerms;
    assignee?: DashboardUserId;
    status?: WatchlistScreeningStatus;
    client_user_id?: ClientUserId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
    reset_fields?: WatchlistScreeningEntityUpdateRequestResettableFieldList;
  }) => Promise<WatchlistScreeningEntityUpdateResponse>;

  /**
   * Create a new Watchlist Screening to check your customer against watchlists defined in the associated Watchlist Program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.
   * @see /api/products/monitor/#watchlist_screeningindividualcreate
   */
  watchlistScreeningIndividualCreate: (input: {
    search_terms: WatchlistScreeningRequestSearchTerms;
    client_user_id?: ClientUserId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<WatchlistScreeningIndividualCreateResponse>;

  /**
   * Retrieve a previously created individual watchlist screening
   * @see /api/products/monitor/#watchlist_screeningindividualget
   */
  watchlistScreeningIndividualGet: (input: {
    watchlist_screening_id: WatchlistScreeningIndividualId;
    secret?: ApiSecret;
    client_id?: ApiClientId;
  }) => Promise<WatchlistScreeningIndividualGetResponse>;

  /**
   * List all changes to the individual watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.
   * @see /api/products/monitor/#watchlist_screeningindividualhistorylist
   */
  watchlistScreeningIndividualHistoryList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    watchlist_screening_id: WatchlistScreeningIndividualId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningIndividualHistoryListResponse>;

  /**
   * List all hits found by Plaid for a particular individual watchlist screening.
   * @see /api/products/monitor/#watchlist_screeningindividualhitlist
   */
  watchlistScreeningIndividualHitList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    watchlist_screening_id: WatchlistScreeningIndividualId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningIndividualHitListResponse>;

  /**
   * List previously created watchlist screenings for individuals
   * @see /api/products/monitor/#watchlist_screeningindividuallist
   */
  watchlistScreeningIndividualList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    watchlist_program_id: WatchlistProgramId;
    client_user_id?: ClientUserId;
    status?: WatchlistScreeningStatus;
    assignee?: DashboardUserId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningIndividualListResponse>;

  /**
   * Get an individual watchlist screening program
   * @see /api/products/monitor/#watchlist_screeningindividualprogramget
   */
  watchlistScreeningIndividualProgramGet: (input: {
    watchlist_program_id: WatchlistProgramId;
    secret?: ApiSecret;
    client_id?: ApiClientId;
  }) => Promise<WatchlistScreeningIndividualProgramGetResponse>;

  /**
   * List all individual watchlist screening programs
   * @see /api/products/monitor/#watchlist_screeningindividualprogramlist
   */
  watchlistScreeningIndividualProgramList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningIndividualProgramListResponse>;

  /**
   * Create a review for the individual watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.
   * @see /api/products/monitor/#watchlist_screeningindividualreviewcreate
   */
  watchlistScreeningIndividualReviewCreate: (input: {
    /** Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected. */
    confirmed_hits: (WatchlistScreeningHitId)[];
    /** Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed. */
    dismissed_hits: (WatchlistScreeningHitId)[];
    comment?: ReviewComment;
    client_id?: ApiClientId;
    secret?: ApiSecret;
    watchlist_screening_id: WatchlistScreeningIndividualId;
  }) => Promise<WatchlistScreeningIndividualReviewCreateResponse>;

  /**
   * List all reviews for the individual watchlist screening.
   * @see /api/products/monitor/#watchlist_screeningindividualreviewlist
   */
  watchlistScreeningIndividualReviewList: (input: {
    secret?: ApiSecret;
    client_id?: ApiClientId;
    watchlist_screening_id: WatchlistScreeningIndividualId;
    cursor?: Cursor;
  }) => Promise<WatchlistScreeningIndividualReviewListResponse>;

  /**
   * Update a specific individual watchlist screening. This endpoint can be used to add additional customer information, correct outdated information, add a reference id, assign the individual to a reviewer, and update which program it is associated with. Please note that you may not update `search_terms` and `status` at the same time since editing `search_terms` may trigger an automatic `status` change.
   * @see /api/products/monitor/#watchlist_screeningindividualupdate
   */
  watchlistScreeningIndividualUpdate: (input: {
    watchlist_screening_id: WatchlistScreeningIndividualId;
    search_terms?: UpdateIndividualScreeningRequestSearchTerms;
    assignee?: DashboardUserId;
    status?: WatchlistScreeningStatus;
    client_user_id?: ClientUserId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
    reset_fields?: WatchlistScreeningIndividualUpdateRequestResettableFieldList;
  }) => Promise<WatchlistScreeningIndividualUpdateResponse>;

  /**
   * Use `/beacon/account_risk/v1/evaluate` to get risk insights for a linked account.
   * @see none
   */
  beaconAccountRiskEvaluate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token?: AccessToken;
    options?: BeaconAccountRiskEvaluateRequestOptions;
    /** A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple evaluations and/or multiple linked accounts. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. */
    client_user_id?: string;
    /** Unique identifier of what you are looking to evaluate (account add, information change, etc.) to allow us to tie the activity to the decisions and possible fraud outcome sent via our feedback endpoints. You can use your internal request ID or similar. */
    client_evaluation_id?: string;
    evaluation_reason?: BeaconAccountRiskEvaluateEvaluationReason;
    device?: SignalDevice;
    /** The time the event for evaluation has occurred. Populate this field for backfilling data. If you don’t populate this field, we’ll use the timestamp at the time of receipt. Use ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ). */
    evaluate_time?: string;
  }) => Promise<BeaconAccountRiskEvaluateResponse>;

  /**
   * Create and scan a Beacon User against your Beacon Program, according to your program's settings.  When you submit a new user to `/beacon/user/create`, several checks are performed immediately:    - The user's PII (provided within the `user` object) is searched against all other users within the Beacon Program you specified. If a match is found that violates your program's "Duplicate Information Filtering" settings, the user will be returned with a status of `pending_review`.    - The user's PII is also searched against all fraud reports created by your organization across all of your Beacon Programs. If the user's data matches a fraud report that your team created, the user will be returned with a status of `rejected`.    - Finally, the user's PII is searched against all fraud report shared with the Beacon Network by other companies. If a matching fraud report is found, the user will be returned with a `pending_review` status if your program has enabled automatic flagging based on network fraud.
   * @see /api/products/beacon/#beaconusercreate
   */
  beaconUserCreate: (input: {
    program_id: BeaconProgramId;
    client_user_id: ClientUserId;
    user: BeaconUserRequestData;
    /** Send this array of access tokens to link accounts to the Beacon User and have them evaluated for Account Insights. A maximum of 50 accounts total can be added to a single Beacon User. */
    access_tokens?: (AccessToken)[] | null;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconUserCreateResponse>;

  /**
   * Fetch a Beacon User.  The Beacon User is returned with all of their associated information and a `status` based on the Beacon Network duplicate record and fraud checks. 
   * @see /api/products/beacon/#beaconuserget
   */
  beaconUserGet: (input: {
    beacon_user_id: BeaconUserId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconUserGetResponse>;

  /**
   * Update the status of a Beacon User.  When updating a Beacon User's status via this endpoint, Plaid validates that the status change is consistent with the related state for this Beacon User. Specifically, we will check:  1. Whether there are any associated Beacon Reports connected to the Beacon User, and 2. Whether there are any confirmed Beacon Report Syndications connected to the Beacon User.  When updating a Beacon User's status to `rejected`, we enforce that either a Beacon Report has been created for the Beacon User or a Beacon Report Syndication has been confirmed. When updating a Beacon User's status to `cleared`, we enforce that there are no active Beacon Reports or confirmed Beacon Report Syndications associated with the user. If you previously created a Beacon Report for this user, you must delete it before updating the Beacon User's status to `cleared`. There are no restrictions on updating a Beacon User's status to `pending_review`.  If these conditions are not met, the request will be rejected with an error explaining the issue.
   * @see /api/products/beacon/#beaconuserreview
   */
  beaconUserReview: (input: {
    beacon_user_id: BeaconUserId;
    status: BeaconUserStatus;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconUserGetResponse>;

  /**
   * Create a fraud report for a given Beacon User.
   * @see /api/products/beacon/#beaconreportcreate
   */
  beaconReportCreate: (input: {
    beacon_user_id: BeaconUserId;
    type: BeaconReportCreateType;
    fraud_date: Iso8601Date;
    fraud_amount?: FraudAmount;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconReportCreateResponse>;

  /**
   * Use the `/beacon/report/list` endpoint to view all Beacon Reports you created for a specific Beacon User. The reports returned by this endpoint are exclusively reports you created for a specific user. A Beacon User can only have one active report at a time, but a new report can be created if a previous report has been deleted. The results from this endpoint are paginated; the `next_cursor` field will be populated if there is another page of results that can be retrieved. To fetch the next page, pass the `next_cursor` value as the `cursor` parameter in the next request.
   * @see /api/products/beacon/#beaconreportlist
   */
  beaconReportList: (input: {
    beacon_user_id: BeaconUserId;
    cursor?: Cursor;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconReportListResponse>;

  /**
   * Use the `/beacon/report_syndication/list` endpoint to view all Beacon Reports that have been syndicated to a specific Beacon User. This endpoint returns Beacon Report Syndications which are references to Beacon Reports created either by you, or another Beacon customer, that matched the specified Beacon User. A Beacon User can have multiple active Beacon Report Syndications at once. The results from this endpoint are paginated; the `next_cursor` field will be populated if there is another page of results that can be retrieved. To fetch the next page, pass the `next_cursor` value as the `cursor` parameter in the next request.
   * @see /api/products/beacon/#beaconreport_syndicationlist
   */
  beaconReportSyndicationList: (input: {
    beacon_user_id: BeaconUserId;
    cursor?: Cursor;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconReportSyndicationListResponse>;

  /**
   * Returns a Beacon report for a given Beacon report id.
   * @see /api/products/beacon/#beaconreportget
   */
  beaconReportGet: (input: {
    beacon_report_id: BeaconReportId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconReportGetResponse>;

  /**
   * Returns a Beacon Report Syndication for a given Beacon Report Syndication id.
   * @see /api/products/beacon/#beaconreport_syndicationget
   */
  beaconReportSyndicationGet: (input: {
    beacon_report_syndication_id: BeaconReportSyndicationId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconReportSyndicationGetResponse>;

  /**
   * Update the identity data for a Beacon User in your Beacon Program or add new accounts to the Beacon User.  Similar to `/beacon/user/create`, several checks are performed immediately when you submit an identity data change to `/beacon/user/update`:    - The user's updated PII is searched against all other users within the Beacon Program you specified. If a match is found that violates your program's "Duplicate Information Filtering" settings, the user will be returned with a status of `pending_review`.    - The user's updated PII is also searched against all fraud reports created by your organization across all of your Beacon Programs. If the user's data matches a fraud report that your team created, the user will be returned with a status of `rejected`.    - Finally, the user's PII is searched against all fraud report shared with the Beacon Network by other companies. If a matching fraud report is found, the user will be returned with a `pending_review` status if your program has enabled automatic flagging based on network fraud.  Plaid maintains a version history for each Beacon User, so the Beacon User's identity data before and after the update is retained as separate versions.
   * @see /api/products/beacon/#beaconuserupdate
   */
  beaconUserUpdate: (input: {
    beacon_user_id: BeaconUserId;
    user?: BeaconUserUpdateRequestData;
    /** Send this array of access tokens to add accounts to this user for evaluation. This will add accounts to this Beacon User. If left null only existing accounts will be returned in response. A maximum of 50 accounts total can be added to a Beacon User. */
    access_tokens?: (AccessToken)[] | null;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconUserUpdateResponse>;

  /**
   * Returns a Beacon Duplicate for a given Beacon Duplicate id.  A Beacon Duplicate represents a pair of similar Beacon Users within your organization.  Two Beacon User revisions are returned for each Duplicate record in either the `beacon_user1` or `beacon_user2` response fields.  The `analysis` field in the response indicates which fields matched between `beacon_user1` and `beacon_user2`. 
   * @see /api/products/beacon/#beaconduplicateget
   */
  beaconDuplicateGet: (input: {
    beacon_duplicate_id: BeaconDuplicateId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconDuplicateGetResponse>;

  /**
   * Try to autofill an Identity Verification based of the provided phone number, date of birth and country of residence.
   * @see /api/products/identity-verification/#identity_verificationautofillcreate
   */
  identityVerificationAutofillCreate: (input: {
    identity_verification_id: IdentityVerificationId;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<IdentityVerificationAutofillCreateResponse>;

  /**
   * List all changes to the Beacon User in reverse-chronological order.
   * @see /api/products/beacon/#beaconuserhistorylist
   */
  beaconUserHistoryList: (input: {
    beacon_user_id: BeaconUserId;
    cursor?: Cursor;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconUserHistoryListResponse>;

  /**
   * Get Account Insights for all Accounts linked to this Beacon User. The insights for each account are computed based on the information that was last retrieved from the financial institution.
   * @see /api/products/beacon/#beaconuseraccount_insightsget
   */
  beaconUserAccountInsightsGet: (input: {
    beacon_user_id: BeaconUserId;
    access_token: AccessToken;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BeaconUserAccountInsightsGetResponse>;

  /**
   * Use this endpoint to get basic information about a user as it relates to their fraud profile with Protect.
   * @see /api/products/protect/#protectuserinsightsget
   */
  protectUserInsightsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Plaid User ID. Either `user_id` or `client_user_id` must be provided. */
    user_id?: string;
    /** A unique ID representing the end user. Either `user_id` or `client_user_id` must be provided. */
    client_user_id?: string;
  }) => Promise<ProtectUserInsightsGetResponse>;

  /**
   * Use this endpoint to create a Protect report to document fraud incidents, investigation outcomes, or other risk events. This endpoint allows you to report various types of incidents including account takeovers, identity fraud, unauthorized transactions, and other security events. The reported data helps improve fraud detection models and provides valuable feedback to enhance the overall security of the Plaid network. Reports can be created for confirmed incidents that have been fully investigated, or for suspected incidents that require further review. You can associate reports with specific users, sessions, or transactions to provide comprehensive context about the incident.
   * @see /api/products/protect/#protectreportcreate
   */
  protectReportCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Plaid User ID associated with the report. */
    user_id?: string;
    incident_event?: ProtectIncidentEvent;
    report_confidence: ProtectReportConfidence;
    report_type: ProtectReportType;
    report_source: ProtectReportSource;
    bank_account?: ProtectBankAccount;
    /** Must be a valid ACH return code (e.g. `R01`), required if `report_type` is `ACH_RETURN`. */
    ach_return_code?: string | null;
    /** Additional context or details about the report, required if `report_type` is `OTHER`. */
    notes?: string | null;
  }) => Promise<ProtectReportCreateResponse>;

  /**
   * Use this endpoint to compute a Protect Trust Index score and retrieve fraud attributes.  For link-session models, if the Link session is not yet complete, the endpoint returns HTTP 400 with `error_type` = `INVALID_REQUEST` and `error_code` = `FAILED_PRECONDITION`.
   * @see /api/products/protect/#protectcompute
   */
  protectCompute: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The name of the Trust Index model to use for calculating the Trust Index Score, with a major.minor version suffix. Examples include `ti-link-session-2.0` and `ti-identity-2.0`. The model specified may require certain fields within `model_inputs`. For example, `ti-link-session-2.0` requires the `link` field to be provided in `model_inputs`. */
    model: string;
    user: ProtectUser;
    model_inputs?: ProtectModelInputs;
  }) => Promise<ProtectComputeResponse>;

  /**
   * Send a new event to enrich user data and optionally get a Trust Index score for the event.
   * @see none
   */
  protectEventSend: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Timestamp of the event. Might be the current moment or a time in the past. In [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"` */
    timestamp?: string;
    event: ProtectEvent;
    /** Protect Session ID should be provided for any event correlated with a frontend user session started via the Protect SDK. */
    protect_session_id?: string;
    /** Whether this event should be scored with Trust Index. The default is false. */
    request_trust_index?: boolean;
  }) => Promise<ProtectEventSendResponse>;

  /**
   * Get information about a user event including Trust Index score and fraud attributes.
   * @see none
   */
  protectEventGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The event ID to retrieve information for. */
    event_id: string;
  }) => Promise<ProtectEventGetResponse>;

  /**
   * Retrieve the current state of a specific business verification.
   * @see /api/products/business-verification/#businessverificationget
   */
  businessVerificationGet: (input: {
    business_verification_id: BusinessVerificationId;
    secret?: ApiSecret;
    client_id?: ApiClientId;
  }) => Promise<BusinessVerificationGetResponse>;

  /**
   * Create a new business verification to check a business's identity and risk profile.
   * @see /api/products/business-verification/#businessverificationcreate
   */
  businessVerificationCreate: (input: {
    client_user_id: ClientUserId;
    business?: BusinessVerificationCreateRequestBusiness;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BusinessVerificationCreateResponse>;

  /**
   * The `/processor/auth/get` endpoint returns the bank account and bank identification number (such as the routing number, for US accounts), for a checking, savings, or cash management account that''s associated with a given `processor_token`. The endpoint also returns high-level account data and balances when available.  Versioning note: API versions 2019-05-29 and earlier use a different schema for the `numbers` object returned by this endpoint. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2020-09-14). 
   * @see /api/processor-partners/#processorauthget
   */
  processorAuthGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
  }) => Promise<ProcessorAuthGetResponse>;

  /**
   * This endpoint returns the account associated with a given processor token.  This endpoint retrieves cached information, rather than extracting fresh information from the institution. As a result, the account balance returned may not be up-to-date; for realtime balance information, use `/processor/balance/get` instead. Note that some information is nullable. 
   * @see /api/processor-partners/#processoraccountget
   */
  processorAccountGet: (input: {
    client_id?: ApiClientId;
    processor_token: ProcessorToken;
    secret?: ApiSecret;
  }) => Promise<ProcessorAccountGetResponse>;

  /**
   * This endpoint returns the stock position data of the account associated with a given processor token. 
   * @see /api/processor-partners/#processorinvestmentsholdingsget
   */
  processorInvestmentsHoldingsGet: (input: {
    client_id?: ApiClientId;
    processor_token: ProcessorToken;
    secret?: ApiSecret;
  }) => Promise<ProcessorInvestmentsHoldingsGetResponse>;

  /**
   * The `/processor/investments/auth/get` endpoint allows you to retrieve information about the account authorized by a processor token, including account numbers, account owners, holdings, and data provenance information.  To receive Investments Auth webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint. 
   * @see /api/processor-partners/#processorinvestmentsauthget
   */
  processorInvestmentsAuthGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
  }) => Promise<ProcessorInvestmentsAuthGetResponse>;

  /**
   * The `/processor/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for the investment account associated with the processor token.  Transactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Due to the potentially large number of investment transactions associated with the account, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.  Note that Investments does not have a webhook to indicate when initial transaction data has loaded (unless you use the `async_update` option). Instead, if transactions data is not ready when `/processor/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/processor/investments/transactions/get` immediately after Link may take up to one to two minutes to return.  Data returned by the asynchronous investments extraction flow (when `async_update` is set to true) may not be immediately available to `/processor/investments/transactions/get`. To be alerted when the data is ready to be fetched, listen for the `HISTORICAL_UPDATE` webhook. If no investments history is ready when `/processor/investments/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.  To receive Investments Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.
   * @see /api/processor-partners/#processorinvestmentstransactionsget
   */
  processorInvestmentsTransactionsGet: (input: {
    client_id?: ApiClientId;
    options?: InvestmentsTransactionsGetRequestOptions;
    processor_token: ProcessorToken;
    secret?: ApiSecret;
    /** The earliest date for which data should be returned. Dates should be formatted as YYYY-MM-DD. */
    start_date: string;
    /** The latest date for which data should be returned. Dates should be formatted as YYYY-MM-DD. */
    end_date: string;
  }) => Promise<ProcessorInvestmentsTransactionsGetResponse>;

  /**
   * The `/processor/transactions/get` endpoint allows developers to receive user-authorized transaction data for credit, depository, and some loan-type accounts (only those with account subtype `student`; coverage may be limited). Transaction data is standardized across financial institutions, and in many cases transactions are linked to a clean name, entity type, location, and category. Similarly, account data is standardized and returned with a clean name, number, balance, and other meta information where available.  Transactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/processor/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).  Due to the potentially large number of transactions associated with a processor token, results are paginated. Manipulate the `count` and `offset` parameters in conjunction with the `total_transactions` response body field to fetch all available transactions.  Data returned by `/processor/transactions/get` will be the data available for the processor token as of the most recent successful check for new transactions. Plaid typically checks for new data multiple times a day, but these checks may occur less frequently, such as once a day, depending on the institution. To force Plaid to check for new transactions, you can use the `/processor/transactions/refresh` endpoint.  Note that data may not be immediately available to `/processor/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `transactions`, or upon the first call to `/processor/transactions/get`, if it wasn't. If no transaction history is ready when `/processor/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.  To receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.
   * @see /api/processor-partners/#processortransactionsget
   */
  processorTransactionsGet: (input: {
    client_id?: ApiClientId;
    options?: ProcessorTransactionsGetRequestOptions;
    processor_token: ProcessorToken;
    secret?: ApiSecret;
    /** The earliest date for which data should be returned. Dates should be formatted as YYYY-MM-DD. */
    start_date: string;
    /** The latest date for which data should be returned. Dates should be formatted as YYYY-MM-DD. */
    end_date: string;
  }) => Promise<ProcessorTransactionsGetResponse>;

  /**
   *  The `/processor/transactions/sync` endpoint retrieves transactions associated with an Item and can fetch updates using a cursor to track which updates have already been seen.  For important instructions on integrating with `/processor/transactions/sync`, see the [Transactions integration overview](https://plaid.com/docs/transactions/#integration-overview). If you are migrating from an existing integration using `/processor/transactions/get`, see the [Transactions Sync migration guide](https://plaid.com/docs/transactions/sync-migration/).  This endpoint supports `credit`, `depository`, and some `loan`-type accounts (only those with account subtype `student`). For `investments` accounts, use `/investments/transactions/get` instead.  When retrieving paginated updates, track both the `next_cursor` from the latest response and the original cursor from the first call in which `has_more` was `true`; if a call to `/processor/transactions/sync` fails when retrieving a paginated update (e.g due to the [`TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION`](https://plaid.com/docs/errors/transactions/#transactions_sync_mutation_during_pagination) error), the entire pagination request loop must be restarted beginning with the cursor for the first page of the update, rather than retrying only the single request that failed.  If transactions data is not yet available for the Item, which can happen if the Item was not initialized with transactions during the `/link/token/create` call or if `/processor/transactions/sync` was called within a few seconds of Item creation, `/processor/transactions/sync` will return empty transactions arrays.  Plaid typically checks for new transactions data between one and four times per day, depending on the institution. To find out when transactions were last updated for an Item, use the [Item Debugger](https://plaid.com/docs/account/activity/#troubleshooting-with-item-debugger) or call `/item/get`; the `item.status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, use the `/processor/transactions/refresh` endpoint.  To be alerted when new transactions are available, listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) webhook.  To receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.
   * @see /api/processor-partners/#processortransactionssync
   */
  processorTransactionsSync: (input: {
    client_id?: ApiClientId;
    processor_token: ProcessorToken;
    secret?: ApiSecret;
    /** The cursor value represents the last update requested. Providing it will cause the response to only return changes after this update. If omitted, the entire history of updates will be returned, starting with the first-added transactions on the item. Note: The upper-bound length of this cursor is 256 characters of base64. */
    cursor?: string;
    /** The number of transaction updates to fetch. */
    count?: number;
    options?: TransactionsSyncRequestOptions;
  }) => Promise<ProcessorTransactionsSyncResponse>;

  /**
   * `/processor/transactions/refresh` is an optional endpoint for users of the Transactions product. It initiates an on-demand extraction to fetch the newest transactions for a processor token. This on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Transactions-enabled processor token. If changes to transactions are discovered after calling `/processor/transactions/refresh`, Plaid will fire a webhook: for `/transactions/sync` users, [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) will be fired if there are any transactions updated, added, or removed. For users of both `/processor/transactions/sync` and `/processor/transactions/get`, [`TRANSACTIONS_REMOVED`](https://plaid.com/docs/api/products/transactions/#transactions_removed) will be fired if any removed transactions are detected, and [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/transactions/#default_update) will be fired if any new transactions are detected. New transactions can be fetched by calling `/processor/transactions/get` or `/processor/transactions/sync`. Note that the `/transactions/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.  As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.  `/processor/transactions/refresh` is offered as an add-on to Transactions and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.
   * @see /api/processor-partners/#processortransactionsrefresh
   */
  processorTransactionsRefresh: (input: {
    client_id?: ApiClientId;
    processor_token: ProcessorToken;
    secret?: ApiSecret;
  }) => Promise<ProcessorTransactionsRefreshResponse>;

  /**
   * The `/processor/transactions/recurring/get` endpoint allows developers to receive a summary of the recurring outflow and inflow streams (expenses and deposits) from a user’s checking, savings or credit card accounts. Additionally, Plaid provides key insights about each recurring stream including the category, merchant, last amount, and more. Developers can use these insights to build tools and experiences that help their users better manage cash flow, monitor subscriptions, reduce spend, and stay on track with bill payments.  This endpoint is offered as an add-on to Transactions. To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.  This endpoint can only be called on a processor token that has already been initialized with Transactions (either during Link, by specifying it in `/link/token/create`; or after Link, by calling `/processor/transactions/get` or `/processor/transactions/sync`). Once all historical transactions have been fetched, call `/processor/transactions/recurring/get` to receive the Recurring Transactions streams and subscribe to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook. To know when historical transactions have been fetched, if you are using `/processor/transactions/sync` listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#SyncUpdatesAvailableWebhook-historical-update-complete) webhook and check that the `historical_update_complete` field in the payload is `true`. If using `/processor/transactions/get`, listen for the [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhook.  After the initial call, you can call `/processor/transactions/recurring/get` endpoint at any point in the future to retrieve the latest summary of recurring streams. Listen to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook to be notified when new updates are available.  To receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.
   * @see /api/processor-partners/#processortransactionsrecurringget
   */
  processorTransactionsRecurringGet: (input: {
    client_id?: ApiClientId;
    processor_token: ProcessorToken;
    secret?: ApiSecret;
    options?: TransactionsRecurringGetRequestOptions;
  }) => Promise<ProcessorTransactionsRecurringGetResponse>;

  /**
   * Use `/processor/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment and additional risk signals.  `/processor/signal/evaluate` uses Rulesets that are configured on the end customer's Dashboard and can be used with either the Signal Transaction Scores product or the Balance product. Which product is used will be determined by the `ruleset_key` that you provide. Note that only customer-configured rulesets work with this endpoint; as a processor partner, you cannot create or configure your own rulesets. For more details, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/).  Note: This request may have higher latency if Signal Transaction Scores is being added to an existing Item for the first time, or when using a Balance-only ruleset. This is because Plaid must communicate directly with the institution to request data.
   * @see /api/processor-partners/#processorsignalevaluate
   */
  processorSignalEvaluate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
    /** The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters. */
    client_transaction_id: string;
    /** The transaction amount, in USD (e.g. `102.05`) */
    amount: number;
    /** `true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing). */
    user_present?: boolean | null;
    /** A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. */
    client_user_id?: string;
    /** **true** if the ACH transaction is a recurring transaction; **false** otherwise  */
    is_recurring?: boolean | null;
    /** The default ACH or non-ACH payment method to complete the transaction. `SAME_DAY_ACH`: Same Day ACH by Nacha. The debit transaction is processed and settled on the same day. `STANDARD_ACH`: standard ACH by Nacha. `MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods. Possible values:  `SAME_DAY_ACH`, `STANDARD_ACH`, `MULTIPLE_PAYMENT_METHODS` */
    default_payment_method?: string | null;
    user?: SignalUser;
    device?: SignalDevice;
    /** The key of the ruleset to use for this transaction. You can configure a ruleset using the Plaid Dashboard, under [Signal->Rules](https://dashboard.plaid.com/signal/risk-profiles). If not provided, for customers who began using Signal Transaction Scores before October 15, 2025, by default, no ruleset will be used; for customers who began using Signal Transaction Scores after that date, or for Balance customers, the `default` ruleset will be used. For more details, or to opt out of using a ruleset, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/). */
    ruleset_key?: string | null;
  }) => Promise<ProcessorSignalEvaluateResponse>;

  /**
   * After you call `/processor/signal/evaluate`, Plaid will normally infer the outcome from your Signal Rules. However, if you are not using Signal Rules, if the Signal Rules outcome was `REVIEW`, or if you take a different action than the one determined by the Signal Rules, you will need to call `/processor/signal/decision/report`. This helps improve Signal Transaction Score accuracy for your account and is necessary for proper functioning of the rule performance and rule tuning capabilities in the Dashboard. If your effective decision changes after calling `/processor/signal/decision/report` (for example, you indicated that you accepted a transaction, but later on, your payment processor rejected it, so it was never initiated), call `/processor/signal/decision/report` again for the transaction to correct Plaid's records.  If you are using Plaid Transfer as your payment processor, you also do not need to call `/processor/signal/decision/report`, as Plaid can infer outcomes from your Transfer activity.  If using a Balance-only ruleset, this endpoint will not impact scores (Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.
   * @see /api/processor-partners/#processorsignaldecisionreport
   */
  processorSignalDecisionReport: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
    /** Must be the same as the `client_transaction_id` supplied when calling `/processor/signal/evaluate` */
    client_transaction_id: string;
    /** `true` if the ACH transaction was initiated, `false` otherwise.  This field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](https://plaid.com/docs/errors/invalid-request/#invalid_field) error. */
    initiated: boolean;
    /** The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.  For example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization. */
    days_funds_on_hold?: number | null;
    decision_outcome?: SignalDecisionOutcome;
    payment_method?: SignalPaymentMethod;
    /** The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05). */
    amount_instantly_available?: number | null;
  }) => Promise<ProcessorSignalDecisionReportResponse>;

  /**
   * Call the `/processor/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/processor/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.  If you are using the [Plaid Transfer product](https://plaid.com/docs/transfer) to create transfers, it is not necessary to use this endpoint, as Plaid already knows whether the transfer was returned.
   * @see /api/processor-partners/#processorsignalreturnreport
   */
  processorSignalReturnReport: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
    /** Must be the same as the `client_transaction_id` supplied when calling `/processor/signal/evaluate` */
    client_transaction_id: string;
    /** Must be a valid ACH return code (e.g. "R01")  If formatted incorrectly, this will result in an [`INVALID_FIELD`](https://plaid.com/docs/errors/invalid-request/#invalid_field) error. */
    return_code: string;
    /** Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
    returned_at?: string | null;
  }) => Promise<ProcessorSignalReturnReportResponse>;

  /**
   * When a processor token is not initialized with `signal`, call `/processor/signal/prepare` to opt-in that processor token to the data collection process, which will improve the accuracy of the Signal Transaction Score.  If this endpoint is called with a processor token that is already initialized with `signal`, it will return a 200 response and will not modify the processor token.
   * @see /api/processor-partners/#processorsignalprepare
   */
  processorSignalPrepare: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
  }) => Promise<ProcessorSignalPrepareResponse>;

  /**
   * Use the `/processor/bank_transfer/create` endpoint to initiate a new bank transfer as a processor
   * @see /api/processor-partners/#bank_transfercreate
   */
  processorBankTransferCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    idempotency_key: BankTransferIdempotencyKey;
    processor_token: ProcessorToken;
    type: BankTransferType;
    network: BankTransferNetwork;
    amount: BankTransferAmount;
    /** The currency of the transfer amount – should be set to "USD". */
    iso_currency_code: string;
    /** The transfer description. Maximum of 10 characters. */
    description: string;
    ach_class?: AchClass;
    user: BankTransferUser;
    /** An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters. */
    custom_tag?: string | null;
    metadata?: BankTransferMetadata;
    /** Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. */
    origination_account_id?: string | null;
  }) => Promise<ProcessorBankTransferCreateResponse>;

  /**
   * The `/processor/liabilities/get` endpoint returns various details about a loan or credit account. Liabilities data is available primarily for US financial institutions, with some limited coverage of Canadian institutions. Currently supported account types are account type `credit` with account subtype `credit card` or `paypal`, and account type `loan` with account subtype `student` or `mortgage`.  The types of information returned by Liabilities can include balances and due dates, loan terms, and account details such as original loan amount and guarantor. Data is refreshed approximately once per day; the latest data can be retrieved by calling `/processor/liabilities/get`.  Note: This request may take some time to complete if `liabilities` was not specified as an initial product when creating the processor token. This is because Plaid must communicate directly with the institution to retrieve the additional data.
   * @see /api/processor-partners/#processorliabilitiesget
   */
  processorLiabilitiesGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
  }) => Promise<ProcessorLiabilitiesGetResponse>;

  /**
   * The `/processor/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses.
   * @see /api/processor-partners/#processoridentityget
   */
  processorIdentityGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
  }) => Promise<ProcessorIdentityGetResponse>;

  /**
   * The `/processor/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.  Fields within the `balances` object will always be null when retrieved by `/identity/match`. Instead, use the free `/accounts/get` endpoint to request balance cached data, or `/accounts/balance/get` for real-time data.
   * @see /api/processor-partners/#processoridentitymatch
   */
  processorIdentityMatch: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
    user?: IdentityMatchUser;
  }) => Promise<ProcessorIdentityMatchResponse>;

  /**
   * The `/processor/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints may return a balance object, only `/processor/balance/get` forces the available and current balance fields to be refreshed rather than cached. 
   * @see /api/processor-partners/#processorbalanceget
   */
  processorBalanceGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
    options?: ProcessorBalanceGetRequestOptions;
  }) => Promise<ProcessorBalanceGetResponse>;

  /**
   * The POST `/item/webhook/update` allows you to update the webhook URL associated with an Item. This request triggers a [`WEBHOOK_UPDATE_ACKNOWLEDGED`](https://plaid.com/docs/api/items/#webhook_update_acknowledged) webhook to the newly specified webhook URL.
   * @see /api/items/#itemwebhookupdate
   */
  itemWebhookUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The new webhook URL to associate with the Item. To remove a webhook from an Item, set to `null`. */
    webhook?: string | null;
  }) => Promise<ItemWebhookUpdateResponse>;

  /**
   * By default, the `access_token` associated with an Item does not expire and should be stored in a persistent, secure manner.  You can use the `/item/access_token/invalidate` endpoint to rotate the `access_token` associated with an Item. The endpoint returns a new `access_token` and immediately invalidates the previous `access_token`. 
   * @see /api/items/#itemaccess_tokeninvalidate
   */
  itemAccessTokenInvalidate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
  }) => Promise<ItemAccessTokenInvalidateResponse>;

  /**
   * Plaid signs all outgoing webhooks and provides JSON Web Tokens (JWTs) so that you can verify the authenticity of any incoming webhooks to your application. A message signature is included in the `Plaid-Verification` header.  The `/webhook_verification_key/get` endpoint provides a JSON Web Key (JWK) that can be used to verify a JWT.
   * @see /api/webhooks/webhook-verification/#get-webhook-verification-key
   */
  webhookVerificationKeyGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The key ID ( `kid` ) from the JWT header. */
    key_id: string;
  }) => Promise<WebhookVerificationKeyGetResponse>;

  /**
   * The `/liabilities/get` endpoint returns various details about an Item with loan or credit accounts. Liabilities data is available primarily for US financial institutions, with some limited coverage of Canadian institutions. Currently supported account types are account type `credit` with account subtype `credit card` or `paypal`, and account type `loan` with account subtype `student` or `mortgage`. To limit accounts listed in Link to types and subtypes supported by Liabilities, you can use the `account_filters` parameter when [creating a Link token](https://plaid.com/docs/api/link/#linktokencreate).  The types of information returned by Liabilities can include balances and due dates, loan terms, and account details such as original loan amount and guarantor. Data is refreshed approximately once per day; the latest data can be retrieved by calling `/liabilities/get`.
   * @see /api/products/liabilities/#liabilitiesget
   */
  liabilitiesGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    options?: LiabilitiesGetRequestOptions;
  }) => Promise<LiabilitiesGetResponse>;

  /**
   * Create a payment recipient for payment initiation.  The recipient must be in Europe, within a country that is a member of the Single Euro Payment Area (SEPA) or a non-Eurozone country [supported](https://plaid.com/global) by Plaid. For a standing order (recurring) payment, the recipient must be in the UK.  It is recommended to use `bacs` in the UK and `iban` in EU.  The endpoint is idempotent: if a developer has already made a request with the same payment details, Plaid will return the same `recipient_id`. 
   * @see /api/products/payment-initiation/#payment_initiationrecipientcreate
   */
  paymentInitiationRecipientCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The name of the recipient. We recommend using strings of length 18 or less and avoid special characters to ensure compatibility with all institutions. */
    name: string;
    /** The International Bank Account Number (IBAN) for the recipient. If BACS data is not provided, an IBAN is required. */
    iban?: string | null;
    bacs?: RecipientBacsNullable;
    address?: PaymentInitiationAddress;
  }) => Promise<PaymentInitiationRecipientCreateResponse>;

  /**
   * Reverse a settled payment from a Plaid virtual account.  The original payment must be in a settled state to be refunded. To refund partially, specify the amount as part of the request. If the amount is not specified, the refund amount will be equal to all of the remaining payment amount that has not been refunded yet.  The refund will go back to the source account that initiated the payment. The original payment must have been initiated to a Plaid virtual account so that this account can be used to initiate the refund.  Providing counterparty information such as date of birth and address increases the likelihood of refund being successful without human intervention. 
   * @see /api/products/payment-initiation/#payment_initiationpaymentreverse
   */
  paymentInitiationPaymentReverse: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the payment to reverse */
    payment_id: string;
    idempotency_key: WalletTransactionIdempotencyKey;
    /** A reference for the refund. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces. */
    reference: string;
    amount?: PaymentAmountToRefund;
    /** The counterparty's birthdate, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. */
    counterparty_date_of_birth?: string | null;
    counterparty_address?: PaymentInitiationAddress;
  }) => Promise<PaymentInitiationPaymentReverseResponse>;

  /**
   * Get details about a payment recipient you have previously created.
   * @see /api/products/payment-initiation/#payment_initiationrecipientget
   */
  paymentInitiationRecipientGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the recipient */
    recipient_id: string;
  }) => Promise<PaymentInitiationRecipientGetResponse>;

  /**
   * The `/payment_initiation/recipient/list` endpoint list the payment recipients that you have previously created.
   * @see /api/products/payment-initiation/#payment_initiationrecipientlist
   */
  paymentInitiationRecipientList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The maximum number of recipients to return. If `count` is not specified, a maximum of 100 recipients will be returned, beginning with the recipient at the cursor (if specified). */
    count?: number | null;
    /** A value representing the latest recipient to be included in the response. Set this from `next_cursor` received from the previous `/payment_initiation/recipient/list` request. If provided, the response will only contain that recipient and recipients created before it. If omitted, the response will contain recipients starting from the most recent, and in descending order by the `created_at` time. */
    cursor?: string;
  }) => Promise<PaymentInitiationRecipientListResponse>;

  /**
   * After creating a payment recipient, you can use the `/payment_initiation/payment/create` endpoint to create a payment to that recipient.  Payments can be one-time or standing order (recurring) and can be denominated in either EUR, GBP or other chosen [currency](https://plaid.com/docs/api/products/payment-initiation/#payment_initiation-payment-create-request-amount-currency).  If making domestic GBP-denominated payments, your recipient must have been created with BACS numbers. In general, EUR-denominated payments will be sent via SEPA Credit Transfer, GBP-denominated payments will be sent via the Faster Payments network and for non-Eurozone markets typically via the local payment scheme, but the payment network used will be determined by the institution. Payments sent via Faster Payments will typically arrive immediately, while payments sent via SEPA Credit Transfer or other local payment schemes will typically arrive in one business day.  Standing orders (recurring payments) must be denominated in GBP and can only be sent to recipients in the UK. Once created, standing order payments cannot be modified or canceled via the API. An end user can cancel or modify a standing order directly on their banking application or website, or by contacting the bank. Standing orders will follow the payment rules of the underlying rails (Faster Payments in UK). Payments can be sent Monday to Friday, excluding bank holidays. If the pre-arranged date falls on a weekend or bank holiday, the payment is made on the next working day. It is not possible to guarantee the exact time the payment will reach the recipient’s account, although at least 90% of standing order payments are sent by 6am.
   * @see /api/products/payment-initiation/#payment_initiationpaymentcreate
   */
  paymentInitiationPaymentCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the recipient the payment is for. */
    recipient_id: string;
    /** A reference for the payment. This must be an alphanumeric string with at most 18 characters and must not contain any special characters (since not all institutions support them). In order to track settlement via Payment Confirmation, each payment must have a unique reference. If the reference provided through the API is not unique, Plaid will adjust it. Some institutions may limit the reference to less than 18 characters. If necessary, Plaid will adjust the reference by truncating it to fit the institution's requirements. Both the originally provided and automatically adjusted references (if any) can be found in the `reference` and `adjusted_reference` fields, respectively. */
    reference: string;
    amount: PaymentAmount;
    schedule?: ExternalPaymentScheduleRequest;
    options?: ExternalPaymentOptions;
  }) => Promise<PaymentInitiationPaymentCreateResponse>;

  /**
   * The `/payment_initiation/payment/token/create` endpoint has been deprecated. New Plaid customers will be unable to use this endpoint, and existing customers are encouraged to migrate to the newer, `link_token`-based flow. The recommended flow is to provide the `payment_id` to `/link/token/create`, which returns a `link_token` used to initialize Link.  The `/payment_initiation/payment/token/create` is used to create a `payment_token`, which can then be used in Link initialization to enter a payment initiation flow. You can only use a `payment_token` once. If this attempt fails, the end user aborts the flow, or the token expires, you will need to create a new payment token. Creating a new payment token does not require end user input.
   * @see /link/maintain-legacy-integration/#creating-a-payment-token
   */
  createPaymentToken: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `payment_id` returned from `/payment_initiation/payment/create`. */
    payment_id: string;
  }) => Promise<PaymentInitiationPaymentTokenCreateResponse>;

  /**
   * The `/payment_initiation/consent/create` endpoint is used to create a payment consent, which can be used to initiate payments on behalf of the user. Payment consents are created with `UNAUTHORISED` status by default and must be authorised by the user before payments can be initiated.  Consents can be limited in time and scope, and have constraints that describe limitations for payments.
   * @see /api/products/payment-initiation/#payment_initiationconsentcreate
   */
  paymentInitiationConsentCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the recipient the payment consent is for. The created consent can be used to transfer funds to this recipient only. */
    recipient_id: string;
    /** A reference for the payment consent. This must be an alphanumeric string with at most 18 characters and must not contain any special characters. */
    reference: string;
    /** An array of payment consent scopes. */
    scopes?: (PaymentInitiationConsentScope)[];
    type?: PaymentInitiationConsentType;
    constraints: PaymentInitiationConsentConstraints;
    options?: ExternalPaymentInitiationConsentOptions;
    payer_details?: PaymentInitiationConsentPayerDetails;
  }) => Promise<PaymentInitiationConsentCreateResponse>;

  /**
   * The `/payment_initiation/consent/get` endpoint can be used to check the status of a payment consent, as well as to receive basic information such as recipient and constraints.
   * @see /api/products/payment-initiation/#payment_initiationconsentget
   */
  paymentInitiationConsentGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `consent_id` returned from `/payment_initiation/consent/create`. */
    consent_id: string;
  }) => Promise<PaymentInitiationConsentGetResponse>;

  /**
   * The `/payment_initiation/consent/revoke` endpoint can be used to revoke the payment consent. Once the consent is revoked, it is not possible to initiate payments using it.
   * @see /api/products/payment-initiation/#payment_initiationconsentrevoke
   */
  paymentInitiationConsentRevoke: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The consent ID. */
    consent_id: string;
  }) => Promise<PaymentInitiationConsentRevokeResponse>;

  /**
   * The `/payment_initiation/consent/payment/execute` endpoint can be used to execute payments using payment consent.
   * @see /api/products/payment-initiation/#payment_initiationconsentpaymentexecute
   */
  paymentInitiationConsentPaymentExecute: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The consent ID. */
    consent_id: string;
    amount: PaymentAmount;
    idempotency_key: ConsentPaymentIdempotencyKey;
    /** A reference for the payment. This must be an alphanumeric string with at most 18 characters and must not contain any special characters (since not all institutions support them). If not provided, Plaid will automatically fall back to the reference from consent. In order to track settlement via Payment Confirmation, each payment must have a unique reference. If the reference provided through the API is not unique, Plaid will adjust it. Some institutions may limit the reference to less than 18 characters. If necessary, Plaid will adjust the reference by truncating it to fit the institution's requirements. Both the originally provided and automatically adjusted references (if any) can be found in the `reference` and `adjusted_reference` fields, respectively. */
    reference?: string | null;
    scope?: PaymentInitiationConsentScope & string | null;
    processing_mode?: PaymentInitiationConsentProcessingMode;
  }) => Promise<PaymentInitiationConsentPaymentExecuteResponse>;

  /**
   * `/sandbox/item/reset_login/` forces an Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/item/reset_login`, You can then use Plaid Link update mode to restore the Item to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item. In the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.
   * @see /api/sandbox/#sandboxitemreset_login
   */
  sandboxItemResetLogin: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
  }) => Promise<SandboxItemResetLoginResponse>;

  /**
   * `/sandbox/item/application/seed` creates a test connected application on an existing Permissions Manager Item's login. The seeded application will appear in subsequent calls to `/item/application/list`.  The `access_token` must belong to a Permissions Manager Item created via `/item/import` in Sandbox. The `application_id` identifies the application to seed as a connected app. To disconnect a seeded application, use `/item/application/unlink`.
   */
  sandboxItemApplicationSeed: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    application_id: ApplicationId;
  }) => Promise<SandboxItemApplicationSeedResponse>;

  /**
   * The `/sandbox/item/set_verification_status` endpoint can be used to change the verification status of an Item in in the Sandbox in order to simulate the Automated Micro-deposit flow.  For more information on testing Automated Micro-deposits in Sandbox, see [Auth full coverage testing](https://plaid.com/docs/auth/coverage/testing#).
   * @see /api/sandbox/#sandboxitemset_verification_status
   */
  sandboxItemSetVerificationStatus: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The `account_id` of the account whose verification status is to be modified */
    account_id: string;
    /** The verification status to set the account to. */
    verification_status: "automatically_verified" | "verification_expired";
  }) => Promise<SandboxItemSetVerificationStatusResponse>;

  /**
   * `/sandbox/user/reset_login/` functions the same as `/sandbox/item/reset_login`, but will modify Items related to a User. This endpoint forces each Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/user/reset_login`, You can then use Plaid Link update mode to restore Items associated with the User to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item. In the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.
   * @see /api/sandbox/#sandboxuserreset_login
   */
  sandboxUserResetLogin: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    /** An array of `item_id`s associated with the User to be reset.  If empty or `null`, this field will default to resetting all Items associated with the User. */
    item_ids?: (ItemId)[] | null;
    user_id?: NewUserId;
  }) => Promise<SandboxUserResetLoginResponse>;

  /**
   * Exchange a Link `public_token` for an API `access_token`. Link hands off the `public_token` client-side via the `onSuccess` callback once a user has successfully created an Item. The `public_token` is ephemeral and expires after 30 minutes. An `access_token` does not expire, but can be revoked by calling `/item/remove`.  The response also includes an `item_id` that should be stored with the `access_token`. The `item_id` is used to identify an Item in a webhook. The `item_id` can also be retrieved by making an `/item/get` request.
   * @see /api/items/#itempublic_tokenexchange
   */
  itemPublicTokenExchange: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Your `public_token`, obtained from the Link `onSuccess` callback or `/sandbox/item/public_token/create`. */
    public_token: string;
  }) => Promise<ItemPublicTokenExchangeResponse>;

  /**
   * Note: As of July 2020, the `/item/public_token/create` endpoint is deprecated. Instead, use `/link/token/create` with an `access_token` to create a Link token for use with [update mode](https://plaid.com/docs/link/update-mode).  If you need your user to take action to restore or resolve an error associated with an Item, generate a public token with the `/item/public_token/create` endpoint and then initialize Link with that `public_token`.  A `public_token` is one-time use and expires after 30 minutes. You use a `public_token` to initialize Link in [update mode](https://plaid.com/docs/link/update-mode) for a particular Item. You can generate a `public_token` for an Item even if you did not use Link to create the Item originally.  The `/item/public_token/create` endpoint is **not** used to create your initial `public_token`. If you have not already received an `access_token` for a specific Item, use Link to obtain your `public_token` instead. See the [Quickstart](https://plaid.com/docs/quickstart) for more information.
   * @see /api/link/#itempublic_tokencreate
   */
  itemCreatePublicToken: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
  }) => Promise<ItemPublicTokenCreateResponse>;

  /**
   * For Plaid products and flows that use the user object, `/user/create` provides you a single token to access all data associated with the user. You must call this endpoint before calling `/link/token/create` if you are using any of the following: Plaid Check, Income Verification, Multi-Item Link, or Plaid Protect (Identity). If you are using Plaid Protect Link session scoring, you do not need to call `/user/create` first; Plaid will resolve or create the user when `user.client_user_id` is provided in `/link/token/create`. For customers who began using this endpoint on or after December 10, 2025, this endpoint takes a `client_user_id` and an `identity` object and will return a `user_id`. For customers who began using it before that date, the endpoint takes a `client_user_id` and a `consumer_report_user_identity` object and will return a `user_token` and `user_id`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis). In order to create a Plaid Check Consumer Report for a user, the `identity` (new) or `consumer_report_user_identity` (legacy) object must be present. If it is not provided during the `/user/create` call, it can be added later by calling `/user/update`.   In order to generate a Plaid Check Consumer Report, the following `identity` fields, at minimum, are required and must be non-empty: `name`, `date_of_birth`, `emails`, `phone_numbers`, and `addresses`, (with at least one email, phone number, and address designated as `primary`). Plaid Check Consumer Reports can only be created for US-based users; the user's address country must be `US`. If creating a report for sharing with a GSE such as Fannie or Freddie, the user's full SSN must be provided via the `id_numbers` field. Providing at least a partial SSN is also strongly recommended for all use cases, since it improves the accuracy of matching user records during compliance processes such as file disclosure, dispute, or security freeze requests.   When using Plaid Protect, it is highly recommended that you provide an `identity` object to better identify and block fraud across your Link sessions.   Plaid will normalize identity fields before storing them and utilize the same identity across different user-based products.
   * @see /api/users/#usercreate
   */
  userCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A unique ID representing the end user. Maximum of 128 characters. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. */
    client_user_id: string;
    identity?: ClientUserIdentity;
    /** A unique ID representing a CRA reseller's end customer. Maximum of 128 characters. */
    end_customer?: string;
    consumer_report_user_identity?: ConsumerReportUserIdentity;
    /** If your integration with the User API predates December 10, 2025, set this field to `true` to opt into the [new User API](https://plaid.com/docs/api/users/user-apis/). When enabled, you can use the `identity` field instead of `consumer_report_user_identity`. */
    with_upgraded_user?: boolean;
    /** The HTTP header used in API requests to determine which set of User APIs to invoke: the legacy CRA version or the new User API version. */
    "Plaid-New-User-API-Enabled"?: boolean;
  }, options?: { headers?: { "Plaid-New-User-API-Enabled"?: boolean } }) => Promise<UserCreateResponse>;

  /**
   * Get user details using a `user_id`. This endpoint only supports users that were created on the new user API flow, without a `user_token`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis).
   * @see /api/users/#userget
   */
  userGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id: NewUserId;
    /** The HTTP header used in API requests to determine which set of User APIs to invoke: the legacy CRA version or the new User API version. */
    "Plaid-New-User-API-Enabled"?: boolean;
  }, options?: { headers?: { "Plaid-New-User-API-Enabled"?: boolean } }) => Promise<UserGetResponse>;

  /**
   * This endpoint allows customers to explicitly purge identity/PII data provided to Plaid for a given user. This is not exposed to customers by default, as it is meant for special scenarios or requests, but Plaid is obligated to enable customers to delete PII provided to us.
   * @see /api/users/#useridentityremove
   */
  userIdentityRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id: NewUserId;
    /** The HTTP header used in API requests to determine which set of User APIs to invoke: the legacy CRA version or the new User API version. */
    "Plaid-New-User-API-Enabled"?: boolean;
  }, options?: { headers?: { "Plaid-New-User-API-Enabled"?: boolean } }) => Promise<UserIdentityRemoveResponse>;

  /**
   * This endpoint updates user information for an existing `user_id` or `user_token`. If an existing `user_id` or `user_token` is missing fields required for a given use case (e.g. creating a Consumer Report) use `/user/update` to add values for those fields.  Identity updates use merge semantics: provided fields overwrite existing ones; omitted fields remain unchanged.
   * @see /api/users/#userupdate
   */
  userUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    identity?: ClientUserIdentity;
    user_token?: UserToken;
    consumer_report_user_identity?: ConsumerReportUserIdentity;
    /** The HTTP header used in API requests to determine which set of User APIs to invoke: the legacy CRA version or the new User API version. */
    "Plaid-New-User-API-Enabled"?: boolean;
  }, options?: { headers?: { "Plaid-New-User-API-Enabled"?: boolean } }) => Promise<UserUpdateResponse>;

  /**
   * `/user/remove` deletes a `user_id` or `user_token` and and associated information, including any Items associated with the user.
   * @see /api/users/#userremove
   */
  userRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id?: NewUserId;
    user_token?: UserToken;
    /** The HTTP header used in API requests to determine which set of User APIs to invoke: the legacy CRA version or the new User API version. */
    "Plaid-New-User-API-Enabled"?: boolean;
  }, options?: { headers?: { "Plaid-New-User-API-Enabled"?: boolean } }) => Promise<UserRemoveResponse>;

  /**
   * `/user/products/terminate` terminates user-based recurring subscriptions for a given client user. This will remove user-based products (Financial Management, Protect, and CRA products) from all items associated with the user.
   * @see /api/users/#userproductsterminate
   */
  userProductsTerminate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id: NewUserId;
    /** An optional list of user-based products to terminate. If not provided, all user-based products will be terminated. */
    products?: (UserBasedProducts)[];
  }) => Promise<UserProductsTerminateResponse>;

  /**
   * Returns Items associated with a `user_id`, along with their corresponding statuses. Plaid associates an Item with a User when it has been successfully connected within a Link session initialized with that `user_id`.
   * @see /api/users/#useritemsget
   */
  userItemsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    user_id?: NewUserId;
  }) => Promise<UserItemsGetResponse>;

  /**
   * Associates Items to the target user. If an Item is already associated to another user, the Item will be disassociated with the existing user and associated to the target user. This operation supports a max of 100 Items.
   * @see /api/users/#useritemsassociate
   */
  userItemsAssociate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_id: NewUserId;
    /** An array of `item_id`s to be associated with the `user_id`. */
    item_ids: (ItemId)[];
  }) => Promise<UserItemsAssociateResponse>;

  /**
   * Removes specific Items associated with a user. It is equivalent to calling `/item/remove` on each Item individually, but supports use cases (such as Plaid Check) where access tokens are not available. All specified Items must belong to the user or the entire operation fails. Similar to `/item/remove`, this deletes Item product data, terminates billing on the Item's products, and fires webhooks to the financial institution. Once removed, Items cannot be reconnected without going through Link again.
   * @see /api/users/#useritemsremove
   */
  userItemsRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    user_id?: NewUserId;
    /** An array of `item_id`s to be deleted. All Items for removal must be currently associated with the provided `user_id` or `user_token`. Otherwise, the entire operation will error and no Items will be deleted. */
    item_ids: (ItemId)[];
  }) => Promise<UserItemsRemoveResponse>;

  /**
   * This endpoint is used to create a third-party user token. This token can be shared with and used by a specified third-party client to access data associated with the user through supported endpoints.  Ensure you store the `third_party_user_token` along with the `user_token` and `third_party_client_id`, as it is not possible to retrieve a previously created `third_party_user_token`.
   * @see /api/users/#userthirdpartytokencreate
   */
  userThirdPartyTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    /** The Plaid API `client_id` of the third-party client the token will be shared with. The token will only be valid for the specified client. */
    third_party_client_id: string;
    /** The expiration date and time for the third-party user token in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). The expiration is restricted to a maximum of 24 hours from the token's creation time. If not provided, the token will automatically expire after 24 hours. */
    expiration_time?: string | null;
    user_id?: NewUserId;
  }) => Promise<UserThirdPartyTokenCreateResponse>;

  /**
   * This endpoint is used to delete a third-party user token. Once removed, the token can longer be used to access data associated with the user.  Any subsequent calls to retrieve information using the same third-party user token will result in an error stating the third-party user token does not exist.
   * @see /api/users/#userthirdpartytokenremove
   */
  userThirdPartyTokenRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    third_party_user_token: ThirdPartyUserToken;
  }) => Promise<UserThirdPartyTokenRemoveResponse>;

  /**
   * This endpoint can be used for your end users after they complete the Link flow. This endpoint returns a list of Link sessions that your user completed, where each session includes the results from the Link flow.  These results include details about the Item that was created and some product related metadata (showing, for example, whether the user finished the bank income verification step).
   * @see /api/products/income/#creditsessionsget
   */
  creditSessionsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
  }) => Promise<CreditSessionsGetResponse>;

  /**
   * The `/payment_initiation/payment/get` endpoint can be used to check the status of a payment, as well as to receive basic information such as recipient and payment amount. In the case of standing orders, the `/payment_initiation/payment/get` endpoint will provide information about the status of the overall standing order itself; the API cannot be used to retrieve payment status for individual payments within a standing order.  Polling for status updates in Production is highly discouraged. Repeatedly calling `/payment_initiation/payment/get` to check a payment's status is unreliable and may trigger API rate limits. Only the `payment_status_update` webhook should be used to receive real-time status updates in Production.  In the case of standing orders, the `/payment_initiation/payment/get` endpoint will provide information about the status of the overall standing order itself; the API cannot be used to retrieve payment status for individual payments within a standing order.
   * @see /api/products/payment-initiation/#payment_initiationpaymentget
   */
  paymentInitiationPaymentGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `payment_id` returned from `/payment_initiation/payment/create`. */
    payment_id: string;
  }) => Promise<PaymentInitiationPaymentGetResponse>;

  /**
   * The `/payment_initiation/payment/list` endpoint can be used to retrieve all created payments. By default, the 10 most recent payments are returned. You can request more payments and paginate through the results using the optional `count` and `cursor` parameters.
   * @see /api/products/payment-initiation/#payment_initiationpaymentlist
   */
  paymentInitiationPaymentList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The maximum number of payments to return. If `count` is not specified, a maximum of 10 payments will be returned, beginning with the most recent payment before the cursor (if specified). */
    count?: number | null;
    /** A string in RFC 3339 format (i.e. "2019-12-06T22:35:49Z"). Only payments created before the cursor will be returned. */
    cursor?: string | null;
    /** The consent ID. If specified, only payments, executed using this consent, will be returned. */
    consent_id?: string | null;
  }) => Promise<PaymentInitiationPaymentListResponse>;

  /**
   * The `/investments/holdings/get` endpoint allows developers to receive user-authorized stock position data for `investment`-type accounts.
   * @see /api/products/investments/#investmentsholdingsget
   */
  investmentsHoldingsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    options?: InvestmentHoldingsGetRequestOptions;
  }) => Promise<InvestmentsHoldingsGetResponse>;

  /**
   * The `/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for investment accounts.  Transactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Due to the potentially large number of investment transactions associated with an Item, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.  Note that Investments does not have a webhook to indicate when initial transaction data has loaded (unless you use the `async_update` option). Instead, if transactions data is not ready when `/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/investments/transactions/get` immediately after Link may take up to one to two minutes to return.  Data returned by the asynchronous investments extraction flow (when `async_update` is set to true) may not be immediately available to `/investments/transactions/get`. To be alerted when the data is ready to be fetched, listen for the `HISTORICAL_UPDATE` webhook. If no investments history is ready when `/investments/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.
   * @see /api/products/investments/#investmentstransactionsget
   */
  investmentsTransactionsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD. */
    start_date: string;
    /** The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD. */
    end_date: string;
    options?: InvestmentsTransactionsGetRequestOptions;
  }) => Promise<InvestmentsTransactionsGetResponse>;

  /**
   * `/investments/refresh` is an optional endpoint for users of the Investments product. It initiates an on-demand extraction to fetch the newest investment holdings and transactions for an Item. This on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Investments-enabled Item. If changes to investments are discovered after calling `/investments/refresh`, Plaid will fire webhooks: [`HOLDINGS: DEFAULT_UPDATE`](https://plaid.com/docs/api/products/investments/#holdings-default_update) if any new holdings are detected, and [`INVESTMENTS_TRANSACTIONS: DEFAULT_UPDATE`](https://plaid.com/docs/api/products/investments/#investments_transactions-default_update) if any new investment transactions are detected. This webhook will typically not fire in the Sandbox environment, due to the lack of dynamic investment transactions and holdings data. To test this webhook in Sandbox, call `/sandbox/item/fire_webhook`. Updated holdings and investment transactions can be fetched by calling `/investments/holdings/get` and `/investments/transactions/get`. Note that the `/investments/refresh` endpoint is not supported by all institutions. If called on an Item from an institution that does not support this functionality, it will return a `PRODUCT_NOT_SUPPORTED` error.  As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.  `/investments/refresh` is offered as an add-on to Investments and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.
   * @see /api/products/investments/#investmentsrefresh
   */
  investmentsRefresh: (input: {
    client_id?: ApiClientId;
    access_token: AccessToken;
    secret?: ApiSecret;
  }) => Promise<InvestmentsRefreshResponse>;

  /**
   * The `/investments/auth/get` endpoint allows developers to receive user-authorized data to facilitate the transfer of holdings
   * @see /api/products/investments-move/#investmentsauthget
   */
  investmentsAuthGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    options?: InvestmentsAuthGetRequestOptions;
  }) => Promise<InvestmentsAuthGetResponse>;

  /**
   * Used to create a token suitable for sending to one of Plaid's partners to enable integrations. Note that Stripe partnerships use bank account tokens instead; see `/processor/stripe/bank_account_token/create` for creating tokens for use with Stripe integrations. If using multiple processors, multiple different processor tokens can be created for a single access token. Once created, a processor token for a given Item can be modified by calling `/processor/token/permissions/set`. To revoke the processor's access, the entire Item must be deleted by calling `/item/remove`.
   * @see /api/processors/#processortokencreate
   */
  processorTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The `account_id` value obtained from the `onSuccess` callback in Link */
    account_id: string;
    /** The processor you are integrating with. */
    processor: "dwolla" | "galileo" | "modern_treasury" | "ocrolus" | "vesta" | "drivewealth" | "vopay" | "achq" | "check" | "checkbook" | "circle" | "sila_money" | "rize" | "svb_api" | "unit" | "wyre" | "lithic" | "alpaca" | "astra" | "moov" | "treasury_prime" | "marqeta" | "checkout" | "solid" | "highnote" | "gemini" | "apex_clearing" | "gusto" | "adyen" | "atomic" | "i2c" | "wepay" | "riskified" | "utb" | "adp_roll" | "fortress_trust" | "bond" | "bakkt" | "teal" | "zero_hash" | "taba_pay" | "knot" | "sardine" | "alloy" | "finix" | "nuvei" | "layer" | "boom" | "paynote" | "stake" | "wedbush" | "esusu" | "ansa" | "scribeup" | "straddle" | "loanpro" | "bloom_credit" | "sfox" | "brale" | "parafin" | "cardless" | "open_ledger" | "valon" | "gainbridge" | "cardlytics" | "pinwheel" | "thread_bank" | "array" | "fiant" | "oatfi" | "curinos";
  }) => Promise<ProcessorTokenCreateResponse>;

  /**
   * Used to control a processor's access to products on the given processor token. By default, a processor will have access to all available products on the corresponding item. To restrict access to a particular set of products, call this endpoint with the desired products. To restore access to all available products, call this endpoint with an empty list. This endpoint can be called multiple times as your needs and your processor's needs change.
   * @see /api/processors/#processortokenpermissionsset
   */
  processorTokenPermissionsSet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
    /** A list of products the processor token should have access to. An empty list will grant access to all products. */
    products: (Products)[];
  }) => Promise<ProcessorTokenPermissionsSetResponse>;

  /**
   * Used to get a processor token's product permissions. The `products` field will be an empty list if the processor can access all available products.
   * @see /api/processors/#processortokenpermissionsget
   */
  processorTokenPermissionsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
  }) => Promise<ProcessorTokenPermissionsGetResponse>;

  /**
   * This endpoint allows you, the processor, to update the webhook URL associated with a processor token. This request triggers a `WEBHOOK_UPDATE_ACKNOWLEDGED` webhook to the newly specified webhook URL.
   * @see /api/processor-partners/#processortokenwebhookupdate
   */
  processorTokenWebhookUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    processor_token: ProcessorToken;
    /** The new webhook URL to associate with the processor token. To remove a webhook from a processor token, set to `null`. */
    webhook: string | null;
  }) => Promise<ProcessorTokenWebhookUpdateResponse>;

  /**
   *  Used to create a token suitable for sending to Stripe to enable Plaid-Stripe integrations. For a detailed guide on integrating Stripe, see [Add Stripe to your app](https://plaid.com/docs/auth/partnerships/stripe/).  Note that the Stripe bank account token is a one-time use token. To store bank account information for later use, you can use a Stripe customer object and create an associated bank account from the token, or you can use a Stripe Custom account and create an associated external bank account from the token. This bank account information should work indefinitely, unless the user's bank account information changes or they revoke Plaid's permissions to access their account. Stripe bank account information cannot be modified once the bank account token has been created. If you ever need to change the bank account details used by Stripe for a specific customer, have the user go through Link again and create a new bank account token from the new `access_token`.  To revoke a bank account token, the entire underlying access token must be revoked using `/item/remove`.
   * @see /api/processors/#processorstripebank_account_tokencreate
   */
  processorStripeBankAccountTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The `account_id` value obtained from the `onSuccess` callback in Link */
    account_id: string;
  }) => Promise<ProcessorStripeBankAccountTokenCreateResponse>;

  /**
   * Used to create a token suitable for sending to Apex to enable Plaid-Apex integrations.
   * @see /none/
   */
  processorApexProcessorTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The `account_id` value obtained from the `onSuccess` callback in Link */
    account_id: string;
  }) => Promise<ProcessorTokenCreateResponse>;

  /**
   * `/item/import` creates an Item via your Plaid Exchange Integration and returns an `access_token`. As part of an `/item/import` request, you will include a User ID (`user_auth.user_id`) and Authentication Token (`user_auth.auth_token`) that enable data aggregation through your Plaid Exchange API endpoints. These authentication principals are to be chosen by you.  Upon creating an Item via `/item/import`, Plaid will automatically begin an extraction of that Item through the Plaid Exchange infrastructure you have already integrated.
   */
  itemImport: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    institution_id?: ItemImportRequestInstitutionId;
    /** Array of product strings */
    products: (Products)[];
    user_auth: ItemImportRequestUserAuth;
    options?: ItemImportRequestOptions;
  }) => Promise<ItemImportResponse>;

  /**
   * The `/link/token/create` endpoint creates a `link_token`, which is required as a parameter when initializing Link. Once Link has been initialized, it returns a `public_token`. For most Plaid products, the `public_token` is saved and exchanged for an `access_token` via `/item/public_token/exchange` as part of the main Link flow. For more details, see the [Link flow overview](https://plaid.com/docs/link/#link-flow-overview).  A `link_token` generated by `/link/token/create` is also used to initialize other Link flows, such as the [update mode](https://plaid.com/docs/link/update-mode) flow for tokens with expired credentials, or the Identity Verification flow.
   * @see /api/link/#linktokencreate
   */
  linkTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The name of your application, as it should be displayed in Link. Maximum length of 30 characters. If a value longer than 30 characters is provided, Link will display "This Application" instead. */
    client_name: string;
    /** The language that Link should be displayed in. When initializing with Identity Verification, this field is not used; for more details, see [Identity Verification supported languages](https://plaid.com/docs/identity-verification/#supported-languages).  Supported languages are: - Danish (`'da'`) - Dutch (`'nl'`) - English (`'en'`) - Estonian (`'et'`) - French (`'fr'`) - German (`'de'`) - Hindi (`'hi'`) - Italian (`'it'`) - Latvian (`'lv'`) - Lithuanian (`'lt'`) - Norwegian (`'no'`) - Polish (`'pl'`) - Portuguese (`'pt'`) - Romanian (`'ro'`) - Spanish (`'es'`) - Swedish (`'sv'`) - Vietnamese (`'vi'`)  When using a Link customization, the language configured here must match the setting in the customization, or the customization will not be applied. */
    language: string;
    /** Specify an array of Plaid-supported country codes using the ISO-3166-1 alpha-2 country code standard. Institutions from all listed countries will be shown. For a complete mapping of supported products by country, see https://plaid.com/global/. For access to additional countries beyond what you have been approved for, [contact Sales](https://plaid.com/contact/), your account manager, or support.  If using Identity Verification, `country_codes` should be set to the country where your company is based, not the country where your user is located. For all other products, `country_codes` represents the location of your user's financial institution.  If Link is launched with multiple country codes, only products that you are enabled for in all countries will be used by Link. While all countries are enabled by default in Sandbox, in Production only the countries you have requested access for are shown. To request access to additional countries, [file a product access Support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access) via the Plaid dashboard.  If using a Link customization, make sure the country codes in the customization match those specified in `country_codes`, or the customization may not be applied.  If using the Auth features Instant Match, Instant Micro-deposits, Same-day Micro-deposits, Automated Micro-deposits, or Database Auth, `country_codes` must be set to `['US']`. */
    country_codes: (CountryCode)[];
    user?: LinkTokenCreateRequestUser;
    /** A `user_id` generated using `/user/create`. Required for integrations that began using Plaid Protect, Multi-Item Link, or Plaid Check Consumer Report after December 10, 2025. For more details, see [new User APIs](https://plaid.com/docs/api/users/user-apis). One of either the `user_id` or the `user` field is required. */
    user_id?: string;
    /** List of Plaid product(s) that the linked Item must support. If launching Link in update mode, should be omitted (unless you are using update mode to add a credit product, such as Assets, Statements, Income, or Plaid Check Consumer Report, to an existing Item); at least one `product` is required otherwise.  To maximize the number of institutions and accounts available, initialize Link with the minimal product set required for your use case, as the products specified will limit which institutions and account types will be available to your users in Link. Only institutions that support *all* requested products can be selected; if a user attempts to select an institution that does not support a listed product, a "Connectivity not supported" error message will appear in Link. For each specified product, the Item connected by the user must contain at least one compatible account. For details on compatible product / account type combinations, see [the account type/product support matrix](https://plaid.com/docs/api/accounts/#account-type--product-support-matrix).  To add products without limiting the institution list or account types, use the [`optional_products`](https://plaid.com/docs/api/link/#link-token-create-request-optional-products) or  [`required_if_supported_products`](https://plaid.com/docs/api/link/#link-token-create-request-required-if-supported-products) fields. Products can also be added to an Item by calling the product endpoint after obtaining an access token; this may require the product to be listed in the [`additional_consented_products`](https://plaid.com/docs/api/link/#link-token-create-request-additional-consented-products) array. For details, see [Choosing when to initialize products](https://plaid.com/docs/link/initializing-products/).  `balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically be initialized when any other product is initialized.  If launching Link with CRA products, `cra_base_reports` is required and must be included in the `products` array.  Note that, unless you have opted to disable Instant Match support, institutions that support Instant Match will also be shown in Link if `auth` is specified as a product, even though these institutions do not contain `auth` in their product array.  In Production, you will be billed for each product that you specify when initializing Link. Note that a product cannot be removed from an Item once the Item has been initialized with that product. To stop billing on an Item for subscription-based products, such as Liabilities, Investments, and Transactions, remove the Item via `/item/remove`. */
    products?: (Products)[] | null;
    /** List of Plaid product(s) you wish to use only if the institution and account(s) selected by the user support the product. Institutions that do not support these products will still be shown in Link. The products will only be extracted and billed if the user selects an institution and account type that supports them.  There should be no overlap between this array and the `products`, `optional_products`, or `additional_consented_products` arrays. The `products` array must have at least one product.  For more details on using this feature, see [Required if Supported Products](https://plaid.com/docs/link/initializing-products/#required-if-supported-products). */
    required_if_supported_products?: (Products)[] | null;
    /** List of Plaid product(s) that will enhance the consumer's use case, but that your app can function without. Plaid will attempt to fetch data for these products on a best-effort basis, and failure to support these products will not affect Item creation.  There should be no overlap between this array and the `products`, `required_if_supported_products`, or `additional_consented_products` arrays. The `products` array must have at least one product.  For more details on using this feature, see [Optional Products](https://plaid.com/docs/link/initializing-products/#optional-products). */
    optional_products?: (Products)[] | null;
    /** List of additional Plaid product(s) you wish to collect consent for to support your use case. These products will not be billed until you start using them by calling the relevant endpoints.  `balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically have consent collected.  Institutions that do not support these products will still be shown in Link.  There should be no overlap between this array and the `products` or `required_if_supported_products` arrays.  If you include `signal` in `additional_consented_products`, you will need to call [`/signal/prepare`](https://plaid.com/docs/api/products/signal/#signalprepare) before calling `/signal/evaluate` for the first time on an Item in order to get the most accurate results. For more details, see [`/signal/prepare`](https://plaid.com/docs/api/products/signal/#signalprepare). */
    additional_consented_products?: (Products)[] | null;
    /** The destination URL to which any webhooks should be sent. Note that webhooks for Payment Initiation (e-wallet transactions only), Transfer, Bank Transfer (including Auth micro-deposit notification webhooks), Monitor, and Identity Verification are configured via the Dashboard instead. In update mode, this field will not have an effect; to update the webhook receiver endpoint for an existing Item, use `/item/webhook/update` instead. */
    webhook?: string;
    /** The `access_token` associated with the Item to update or reference, used when updating, modifying, or accessing an existing `access_token`. Used when launching Link in update mode, when completing the Same-day (manual) Micro-deposit flow, or (optionally) when initializing Link for a returning user as part of the Transfer UI flow. */
    access_token?: string | null;
    /** A list of access tokens associated with the items to update in Link update mode for the Assets product. Using this instead of the `access_token` field allows the updating of multiple items at once. This feature is in closed beta, please contact your account manager for more info. */
    access_tokens?: (string)[];
    /** The name of the Link customization from the Plaid Dashboard to be applied to Link. If not specified, the `default` customization will be used. When using a Link customization, the language in the customization must match the language selected via the `language` parameter, and the countries in the customization should match the country codes selected via `country_codes`. */
    link_customization_name?: string;
    appearance_mode?: LinkTokenCreateRequestAppearanceMode;
    redirect_uri?: LinkTokenCreateRequestRedirectUri;
    /** The name of your app's Android package. Required if using the `link_token` to initialize Link on Android. Any package name specified here must also be added to the Allowed Android package names setting on the [developer dashboard](https://dashboard.plaid.com/team/api). When creating a `link_token` for initializing Link on other platforms, `android_package_name` must be left blank and `redirect_uri` should be used instead. */
    android_package_name?: string;
    institution_data?: LinkTokenCreateInstitutionData;
    card_switch?: LinkTokenCreateCardSwitch;
    account_filters?: LinkTokenAccountFilters;
    eu_config?: LinkTokenEuConfig;
    /** Used for certain legacy use cases */
    institution_id?: string;
    payment_configuration?: LinkTokenCreateRequestPaymentConfiguration;
    payment_initiation?: LinkTokenCreateRequestPaymentInitiation;
    employment?: LinkTokenCreateRequestEmployment;
    income_verification?: LinkTokenCreateRequestIncomeVerification;
    base_report?: LinkTokenCreateRequestBaseReport;
    credit_partner_insights?: LinkTokenCreateRequestCreditPartnerInsights;
    cra_options?: LinkTokenCreateRequestCraOptions;
    consumer_report_permissible_purpose?: ConsumerReportPermissiblePurpose;
    auth?: LinkTokenCreateRequestAuth;
    transfer?: LinkTokenCreateRequestTransfer;
    update?: LinkTokenCreateRequestUpdate;
    identity_verification?: LinkTokenCreateRequestIdentityVerification;
    statements?: LinkTokenCreateRequestStatements;
    /** A third party user token associated with the current user. */
    third_party_user_token?: string;
    investments?: LinkTokenInvestments;
    investments_auth?: LinkTokenInvestmentsAuth;
    hosted_link?: LinkTokenCreateHostedLink;
    transactions?: LinkTokenTransactions;
    cashflow_report?: LinkTokenCashflowReport;
    /** If `true`, request a CRA connection. Defaults to `false`. */
    cra_enabled?: boolean;
    identity?: LinkTokenCreateIdentity;
    /** If `true`, indicates that client supports linking FinanceKit / AppleCard items. Defaults to `false`. */
    financekit_supported?: boolean;
    /** If `true`, enable linking multiple items in the same Link session. Defaults to `false`. */
    enable_multi_item_link?: boolean;
    /** A user token generated using `/user/create`. Any Item created during the Link session will be associated with the user. Integrations that began using Plaid Protect, Multi-Item Link, or Plaid Check Consumer Report before December 10, 2025 use this field instead of the `user_id`. */
    user_token?: string;
  }) => Promise<LinkTokenCreateResponse>;

  /**
   * The `/link/token/get` endpoint gets information about a Link session, including all callbacks fired during the session along with their metadata, including the public token. This endpoint is used with Link flows that don't provide a public token via frontend callbacks, such as the [Hosted Link flow](https://plaid.com/docs/link/hosted-link/) and the [Multi-Item Link flow](https://plaid.com/docs/link/multi-item-link/). It also can be useful for debugging purposes.  By default, this endpoint will only return complete event data for Hosted Link sessions. To use `/link/token/get` to retrieve event data for non-Hosted-Link sessions, contact your account manager to request that your account be enabled for Link events. If you do not have an account manager, you can submit this request via a support ticket. Enablement for Link events will also cause you to receive additional webhooks related to Link events, such as the `SESSION_FINISHED` and `EVENTS` webhook.
   * @see /api/link/#linktokenget
   */
  linkTokenGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A `link_token` from a previous invocation of `/link/token/create` */
    link_token: string;
  }) => Promise<LinkTokenGetResponse>;

  /**
   * Exchange an OAuth `link_correlation_id` for the corresponding `link_token`. The `link_correlation_id` is only available for `payment_initiation` products and is provided to the client via the OAuth `redirect_uri` as a query parameter. The `link_correlation_id` is ephemeral and expires in a brief period, after which it can no longer be exchanged for the `link_token`.
   * @see /api/oauth/#linkcorrelationid
   */
  linkOauthCorrelationIdExchange: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A `link_correlation_id` from a received OAuth redirect URI callback */
    link_correlation_id: string;
  }) => Promise<LinkOAuthCorrelationIdExchangeResponse>;

  /**
   * `/session/token/create` is used to create a Link token for Layer. The returned Link token is used as an parameter when initializing the Link SDK. For more details, see the [Link flow overview](https://plaid.com/docs/link/#link-flow-overview).
   * @see /api/products/layer/#sessiontokencreate
   */
  sessionTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The id of a template defined in Plaid Dashboard */
    template_id: string;
    user?: SessionTokenCreateRequestUser;
    redirect_uri?: LinkTokenCreateRequestRedirectUri;
    /** The name of your app's Android package. Required if using the session token to initialize Layer on Android. Any package name specified here must also be added to the Allowed Android package names setting on the [developer dashboard](https://dashboard.plaid.com/team/api). When creating a session token for initializing Layer on other platforms, `android_package_name` must be left blank and `redirect_uri` should be used instead. */
    android_package_name?: string;
    /** The destination URL to which any webhooks should be sent. If you use the same webhook listener for all Sandbox or all Production activity, set this value in the Layer template editor in the Dashboard instead. Only provide a value in this field if you need to use multiple webhook URLs per environment (an uncommon use case). If provided, a value in this field will take priority over webhook values set in the Layer template editor. */
    webhook?: string;
    user_id?: NewUserId;
  }) => Promise<SessionTokenCreateResponse>;

  /**
   * The `/transfer/get` endpoint fetches information about the transfer corresponding to the given `transfer_id` or `authorization_id`. One of `transfer_id` or `authorization_id` must be populated but not both.
   * @see /api/products/transfer/reading-transfers/#transferget
   */
  transferGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    transfer_id?: TransferId;
    authorization_id?: TransferAuthorizationId;
    /** The Plaid client ID of the transfer originator. Should only be present if `client_id` is a third-party sender (TPS). */
    originator_client_id?: string | null;
  }) => Promise<TransferGetResponse>;

  /**
   * The `/transfer/recurring/get` fetches information about the recurring transfer corresponding to the given `recurring_transfer_id`.
   * @see /api/products/transfer/recurring-transfers/#transferrecurringget
   */
  transferRecurringGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    recurring_transfer_id: RecurringTransferId;
  }) => Promise<TransferRecurringGetResponse>;

  /**
   * The `/bank_transfer/get` fetches information about the bank transfer corresponding to the given `bank_transfer_id`.
   * @see /bank-transfers/reference#bank_transferget
   */
  bankTransferGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    bank_transfer_id: BankTransferId;
  }) => Promise<BankTransferGetResponse>;

  /**
   * Use the `/transfer/authorization/create` endpoint to authorize a transfer. This endpoint must be called prior to calling `/transfer/create`. The transfer authorization will expire if not used after one hour. (You can contact your account manager to change the default authorization lifetime.)  There are four possible outcomes to calling this endpoint:    - If the `authorization.decision` in the response is `declined`, the proposed transfer has failed the risk check and you cannot proceed with the transfer.    - If the `authorization.decision` is `user_action_required`, additional user input is needed, usually to fix a broken bank connection, before Plaid can properly assess the risk. You need to launch Link in update mode to complete the required user action. When calling `/link/token/create` to get a new Link token, instead of providing `access_token` in the request, you should set [`transfer.authorization_id`](https://plaid.com/docs/api/link/#link-token-create-request-transfer-authorization-id) as the `authorization.id`. After the Link flow is completed, you may re-attempt the authorization.    - If the `authorization.decision` is `approved`, and the `authorization.rationale_code` is `null`, the transfer has passed the risk check and you can proceed to call `/transfer/create`.    - If the `authorization.decision` is `approved` and the `authorization.rationale_code` is non-`null`, the risk check could not be run: you may proceed with the transfer, but should perform your own risk evaluation. For more details, see the response schema.  In Plaid's Sandbox environment the decisions will be returned as follows:    - To approve a transfer with `null` rationale code, make an authorization request with an `amount` less than the available balance in the account.    - To approve a transfer with the rationale code `MANUALLY_VERIFIED_ITEM`, create an Item in Link through the [Same Day Micro-deposits flow](https://plaid.com/docs/auth/coverage/testing/#testing-same-day-micro-deposits).    - To get an authorization decision of `user_action_required`, [reset the login for an Item](https://plaid.com/docs/sandbox/#item_login_required).    - To decline a transfer with the rationale code `NSF`, the available balance on the account must be less than the authorization `amount`. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.    - To decline a transfer with the rationale code `RISK`, the available balance on the account must be exactly $0. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.
   * @see /api/products/transfer/initiating-transfers/#transferauthorizationcreate
   */
  transferAuthorizationCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: TransferAccessToken;
    account_id: TransferAccountId;
    funding_account_id?: TransferMigratedFundingAccountIdRequest;
    /** Specify which ledger balance should be used to fund the transfer. You can find a list of `ledger_id`s in the Accounts page of your Plaid Dashboard. If this field is left blank, this will default to id of the default ledger balance. */
    ledger_id?: string | null;
    payment_profile_token?: TransferPaymentProfileToken;
    type: TransferType;
    network: TransferNetwork;
    amount: TransferAmount;
    ach_class?: AchClass;
    wire_details?: TransferWireDetails;
    user: TransferAuthorizationUserInRequest;
    device?: TransferAuthorizationDevice;
    /** Plaid's unique identifier for the origination account for this authorization. If not specified, the default account will be used. */
    origination_account_id?: string;
    /** The currency of the transfer amount. The default value is "USD". */
    iso_currency_code?: string;
    idempotency_key?: TransferAuthorizationIdempotencyKey;
    /** If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`. This field is not currently used and is present to support planned future functionality. */
    user_present?: boolean | null;
    /** If set to `false`, Plaid will not offer a `guarantee_decision` for this request (Guarantee customers only). This field is deprecated in favor for `guarantee`. */
    with_guarantee?: boolean | null;
    /** Indicates whether the transfer should be evaluated for guarantee coverage. When set to `true`, Plaid assesses the transfer for guarantee coverage and returns a decision in the authorization response. When omitted or set to `false`, the authorization is evaluated without guarantee coverage. */
    request_guarantee?: boolean | null;
    /** The unique identifier returned by Plaid's [beacon](https://plaid.com/docs/transfer/guarantee/#using-a-beacon) when it is run on your webpage. */
    beacon_session_id?: string | null;
    /** The Plaid client ID that is the originator of this transfer. Only needed if creating transfers on behalf of another client as a [Platform customer](https://plaid.com/docs/transfer/application/#originators-vs-platforms). */
    originator_client_id?: string | null;
    credit_funds_source?: TransferCreditFundsSource;
    /** Plaid’s unique identifier for a test clock. This field may only be used when using `sandbox` environment. If provided, the `authorization` is created at the `virtual_time` on the provided test clock. */
    test_clock_id?: string | null;
    /** The key of the Ruleset for the transaction. This feature is currently in closed beta; to request access, contact your account manager. */
    ruleset_key?: string | null;
  }) => Promise<TransferAuthorizationCreateResponse>;

  /**
   * Use the `/transfer/authorization/cancel` endpoint to cancel a transfer authorization. A transfer authorization is eligible for cancellation if it has not yet been used to create a transfer.
   * @see /api/products/transfer/initiating-transfers/#transferauthorizationcancel
   */
  transferAuthorizationCancel: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    authorization_id: TransferAuthorizationId;
  }) => Promise<TransferAuthorizationCancelResponse>;

  /**
   * (Deprecated) Use the `/transfer/balance/get` endpoint to view a balance held with Plaid.
   * @see /api/products/transfer/balance/#transferbalanceget
   */
  transferBalanceGet: (input: {
    client_id?: ApiClientId;
    /** Client ID of the end customer. */
    originator_client_id?: string | null;
    secret?: ApiSecret;
    type?: TransferBalanceType;
  }) => Promise<TransferBalanceGetResponse>;

  /**
   * Use the `/transfer/capabilities/get` endpoint to determine the RTP eligibility information of an account to be used with Transfer. This endpoint works on all Transfer-capable Items, including those created by `/transfer/migrate_account`.
   * @see /api/products/transfer/account-linking/#transfercapabilitiesget
   */
  transferCapabilitiesGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: TransferAccessToken;
    account_id: TransferAccountId;
    payment_profile_token?: PaymentProfileToken;
  }) => Promise<TransferCapabilitiesGetResponse>;

  /**
   * Use the `/transfer/configuration/get` endpoint to view your transfer product configurations.
   * @see /api/products/transfer/metrics/#transferconfigurationget
   */
  transferConfigurationGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Plaid client ID of the transfer originator. Should only be present if `client_id` is a [Platform customer](https://plaid.com/docs/transfer/application/#originators-vs-platforms). */
    originator_client_id?: string | null;
  }) => Promise<TransferConfigurationGetResponse>;

  /**
   * Use the `/transfer/ledger/get` endpoint to view a balance on the ledger held with Plaid.
   * @see /api/products/transfer/ledger/#transferledgerget
   */
  transferLedgerGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Specify which ledger balance to get. Customers can find a list of `ledger_id`s in the Accounts page of your Plaid Dashboard. If this field is left blank, this will default to id of the default ledger balance. */
    ledger_id?: string | null;
    /** Client ID of the end customer. */
    originator_client_id?: string | null;
  }) => Promise<TransferLedgerGetResponse>;

  /**
   * Use the `/transfer/ledger/distribute` endpoint to move available balance between ledgers, if you have multiple. If you’re a platform, you can move funds between one of your ledgers and one of your customer’s ledger.
   * @see /api/products/transfer/ledger/#transferledgerdistribute
   */
  transferLedgerDistribute: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Ledger to pull money from. */
    from_ledger_id: string;
    /** The Ledger to credit money to. */
    to_ledger_id: string;
    /** The amount to move (decimal string with two digits of precision e.g. "10.00"). Amount must be positive. */
    amount: string;
    idempotency_key: LedgerDistributeIdempotencyKey;
    /** An optional description for the ledger distribute operation. */
    description?: string;
  }) => Promise<TransferLedgerDistributeResponse>;

  /**
   * Use the `/transfer/ledger/deposit` endpoint to deposit funds into Plaid Ledger.
   * @see /api/products/transfer/ledger/#transferledgerdeposit
   */
  transferLedgerDeposit: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    originator_client_id?: TransferOriginatorClientId;
    funding_account_id?: TransferLedgerFundingAccountIdRequest;
    /** Specify which ledger balance to deposit to. Customers can find a list of `ledger_id`s in the Accounts page of your Plaid Dashboard. If this field is left blank, this will default to id of the default ledger balance. */
    ledger_id?: string | null;
    /** A positive amount of how much will be deposited into ledger (decimal string with two digits of precision e.g. "5.50"). */
    amount: string;
    description?: SweepDescription;
    idempotency_key: LedgerDepositIdempotencyKey;
    network: TransferAchNetwork;
  }) => Promise<TransferLedgerDepositResponse>;

  /**
   * Use the `/transfer/ledger/withdraw` endpoint to withdraw funds from a Plaid Ledger balance.
   * @see /api/products/transfer/ledger/#transferledgerwithdraw
   */
  transferLedgerWithdraw: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    originator_client_id?: TransferOriginatorClientId;
    funding_account_id?: TransferLedgerFundingAccountIdRequest;
    /** Specify which ledger balance to withdraw from. Customers can find a list of `ledger_id`s in the Accounts page of your Plaid Dashboard. If this field is left blank, this will default to id of the default ledger balance. */
    ledger_id?: string | null;
    /** A positive amount of how much will be withdrawn from the ledger balance (decimal string with two digits of precision e.g. "5.50"). */
    amount: string;
    description?: SweepDescription;
    idempotency_key: LedgerWithdrawIdempotencyKey;
    network: TransferNetwork;
  }) => Promise<TransferLedgerWithdrawResponse>;

  /**
   * Use the `/transfer/originator/funding_account/update` endpoint to update the funding account associated with the originator.
   * @see /api/products/transfer/platform-payments/#transferoriginatorfunding_accountupdate
   */
  transferOriginatorFundingAccountUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Plaid client ID of the transfer originator. */
    originator_client_id: string;
    funding_account: TransferFundingAccount;
  }) => Promise<TransferOriginatorFundingAccountUpdateResponse>;

  /**
   * Use the `/transfer/originator/funding_account/create` endpoint to create a new funding account for the originator.
   * @see /api/products/transfer/platform-payments/#transferoriginatorfunding_accountcreate
   */
  transferOriginatorFundingAccountCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Plaid client ID of the transfer originator. */
    originator_client_id: string;
    funding_account: TransferFundingAccountWithDisplayName;
  }) => Promise<TransferOriginatorFundingAccountCreateResponse>;

  /**
   * Use the `/transfer/metrics/get` endpoint to view your transfer product usage metrics.  In the Sandbox environment, this endpoint returns static placeholder values rather than metrics computed from your Sandbox transfer activity.
   * @see /api/products/transfer/metrics/#transfermetricsget
   */
  transferMetricsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Plaid client ID of the transfer originator. Should only be present if `client_id` is a [Platform customer](https://plaid.com/docs/transfer/application/#originators-vs-platforms). */
    originator_client_id?: string | null;
  }) => Promise<TransferMetricsGetResponse>;

  /**
   * Use the `/transfer/create` endpoint to initiate a new transfer. This endpoint is retryable and idempotent; if a transfer with the provided `transfer_id` has already been created, it will return the transfer details without creating a new transfer. A transfer may still be created if a 500 error is returned; to detect this scenario, use [Transfer events](https://plaid.com/docs/transfer/reconciling-transfers/).
   * @see /api/products/transfer/initiating-transfers/#transfercreate
   */
  transferCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    idempotency_key?: TransferCreateIdempotencyKey;
    access_token: TransferAccessToken;
    account_id: TransferAccountId;
    /** Plaid’s unique identifier for a transfer authorization. This parameter also serves the purpose of acting as an idempotency identifier. */
    authorization_id: string;
    type?: TransferType;
    network?: TransferNetwork;
    amount?: TransferAmount;
    /** The transfer description, maximum of 15 characters (RTP transactions) or 10 characters (ACH transactions). Should represent why the money is moving, not your company name. For recommendations on setting the `description` field to avoid ACH returns, see [Description field recommendations](https://www.plaid.com/docs/transfer/creating-transfers/#description-field-recommendations).  If reprocessing a returned transfer, the `description` field must be `"Retry 1"` or `"Retry 2"`. You may retry a transfer up to 2 times, within 180 days of creating the original transfer. Only transfers that were returned with code `R01` or `R09` may be retried. */
    description: string;
    ach_class?: AchClass;
    user?: TransferUserInRequestDeprecated;
    metadata?: TransferMetadata;
    /** Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank. */
    origination_account_id?: string | null;
    /** The currency of the transfer amount. The default value is "USD". */
    iso_currency_code?: string;
    /** Plaid’s unique identifier for a test clock. This field may only be used when using `sandbox` environment. If provided, the `transfer` is created at the `virtual_time` on the provided `test_clock`. */
    test_clock_id?: string | null;
    facilitator_fee?: TransferFacilitatorFee;
  }) => Promise<TransferCreateResponse>;

  /**
   * Use the `/transfer/recurring/create` endpoint to initiate a new recurring transfer. This capability is not currently supported for Transfer UI or Transfer for Platforms (beta) customers.
   * @see /api/products/transfer/recurring-transfers/#transferrecurringcreate
   */
  transferRecurringCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: TransferAccessToken;
    idempotency_key: TransferRecurringIdempotencyKey;
    account_id: TransferAccountId;
    /** Specify the account used to fund the transfer. Customers can find a list of `funding_account_id`s in the Accounts page of your Plaid Dashboard, under the "Account ID" column. If this field is left blank, it will default to the default `funding_account_id` specified during onboarding. */
    funding_account_id?: string | null;
    type: TransferType;
    network: TransferRecurringNetwork;
    ach_class?: AchClass;
    amount: TransferAmount;
    /** If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`. */
    user_present?: boolean | null;
    /** The currency of the transfer amount. The default value is "USD". */
    iso_currency_code?: string;
    /** The description of the recurring transfer. */
    description: string;
    /** Plaid’s unique identifier for a test clock. This field may only be used when using the `sandbox` environment. If provided, the created `recurring_transfer` is associated with the `test_clock`. New originations are automatically generated when the associated `test_clock` advances. For more details, see [Simulating recurring transfers](https://plaid.com/docs/transfer/sandbox/#simulating-recurring-transfers). */
    test_clock_id?: string | null;
    schedule: TransferRecurringSchedule;
    user: TransferUserInRequest;
    device?: TransferDevice;
  }) => Promise<TransferRecurringCreateResponse>;

  /**
   * Use the `/bank_transfer/create` endpoint to initiate a new bank transfer.
   * @see /bank-transfers/reference#bank_transfercreate
   */
  bankTransferCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    idempotency_key: BankTransferIdempotencyKey;
    access_token: BankTransferAccessToken;
    /** The Plaid `account_id` for the account that will be debited or credited. */
    account_id: string;
    type: BankTransferType;
    network: BankTransferNetwork;
    amount: BankTransferAmount;
    /** The currency of the transfer amount – should be set to "USD". */
    iso_currency_code: string;
    /** The transfer description. Maximum of 10 characters. */
    description: string;
    ach_class?: AchClass;
    user: BankTransferUser;
    /** An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters. */
    custom_tag?: string | null;
    metadata?: BankTransferMetadata;
    /** Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank. */
    origination_account_id?: string | null;
  }) => Promise<BankTransferCreateResponse>;

  /**
   * Use the `/transfer/list` endpoint to see a list of all your transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired transfers. 
   * @see /api/products/transfer/reading-transfers/#transferlist
   */
  transferList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start `created` datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    start_date?: string | null;
    /** The end `created` datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    end_date?: string | null;
    /** The maximum number of transfers to return. */
    count?: number;
    /** The number of transfers to skip before returning results. */
    offset?: number;
    /** Filter transfers to only those originated through the specified origination account. */
    origination_account_id?: string | null;
    /** Filter transfers to only those with the specified originator client. */
    originator_client_id?: string | null;
    /** Filter transfers to only those with the specified `funding_account_id`. */
    funding_account_id?: string | null;
  }) => Promise<TransferListResponse>;

  /**
   * Use the `/transfer/recurring/list` endpoint to see a list of all your recurring transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired recurring transfers. 
   * @see /api/products/transfer/recurring-transfers/#transferrecurringlist
   */
  transferRecurringList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start `created` datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    start_time?: string | null;
    /** The end `created` datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    end_time?: string | null;
    /** The maximum number of recurring transfers to return. */
    count?: number;
    /** The number of recurring transfers to skip before returning results. */
    offset?: number;
    /** Filter recurring transfers to only those with the specified `funding_account_id`. */
    funding_account_id?: string | null;
  }) => Promise<TransferRecurringListResponse>;

  /**
   * Use the `/bank_transfer/list` endpoint to see a list of all your bank transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired bank transfers. 
   * @see /bank-transfers/reference#bank_transferlist
   */
  bankTransferList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    start_date?: string | null;
    /** The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    end_date?: string | null;
    /** The maximum number of bank transfers to return. */
    count?: number;
    /** The number of bank transfers to skip before returning results. */
    offset?: number;
    /** Filter bank transfers to only those originated through the specified origination account. */
    origination_account_id?: string | null;
    direction?: BankTransferDirection;
  }) => Promise<BankTransferListResponse>;

  /**
   * Use the `/transfer/cancel` endpoint to cancel a transfer.  A transfer is eligible for cancellation if the `cancellable` property returned by `/transfer/get` is `true`.
   * @see /api/products/transfer/initiating-transfers/#transfercancel
   */
  transferCancel: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    transfer_id: TransferId;
    /** The Plaid client ID of the transfer originator. Should only be present if `client_id` is a third-party sender (TPS). */
    originator_client_id?: string | null;
    reason_code?: ReasonCode;
  }) => Promise<TransferCancelResponse>;

  /**
   * Use the `/transfer/recurring/cancel` endpoint to cancel a recurring transfer.  Scheduled transfer that hasn't been submitted to bank will be cancelled.
   * @see /api/products/transfer/recurring-transfers/#transferrecurringcancel
   */
  transferRecurringCancel: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    recurring_transfer_id: RecurringTransferId;
  }) => Promise<TransferRecurringCancelResponse>;

  /**
   * Use the `/bank_transfer/cancel` endpoint to cancel a bank transfer.  A transfer is eligible for cancelation if the `cancellable` property returned by `/bank_transfer/get` is `true`.
   * @see /bank-transfers/reference#bank_transfercancel
   */
  bankTransferCancel: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    bank_transfer_id: BankTransferId;
  }) => Promise<BankTransferCancelResponse>;

  /**
   * Use the `/transfer/event/list` endpoint to get a list of transfer events based on specified filter criteria.
   * @see /api/products/transfer/reading-transfers/#transfereventlist
   */
  transferEventList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start `created` datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    start_date?: string | null;
    /** The end `created` datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    end_date?: string | null;
    /** Plaid’s unique identifier for a transfer. */
    transfer_id?: string | null;
    /** The account ID to get events for all transactions to/from an account. */
    account_id?: string | null;
    transfer_type?: TransferEventListTransferType;
    /** Filter events by event type. */
    event_types?: (TransferEventType)[];
    /** Plaid’s unique identifier for a sweep. */
    sweep_id?: string;
    /** The maximum number of transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned. */
    count?: number | null;
    /** The offset into the list of transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 events will be returned. */
    offset?: number | null;
    /** The origination account ID to get events for transfers from a specific origination account. */
    origination_account_id?: string | null;
    /** Filter transfer events to only those with the specified originator client. */
    originator_client_id?: string | null;
    /** Filter transfer events to only those with the specified `funding_account_id`. */
    funding_account_id?: string | null;
  }) => Promise<TransferEventListResponse>;

  /**
   * Use the `/transfer/ledger/event/list` endpoint to get a list of ledger events for a specific ledger based on specified filter criteria.
   * @see /api/products/transfer/ledger/#transferledgereventlist
   */
  transferLedgerEventList: (input: {
    client_id?: ApiClientId;
    /** Filter transfer events to only those with the specified originator client. (This field is specifically for resellers. Caller's client ID will be used if this field is not specified.) */
    originator_client_id?: string | null;
    secret?: ApiSecret;
    /** The start created datetime of transfers to list. This should be in RFC 3339 format (i.e. 2019-12-06T22:35:49Z) */
    start_date?: string | null;
    /** The end created datetime of transfers to list. This should be in RFC 3339 format (i.e. 2019-12-06T22:35:49Z) */
    end_date?: string | null;
    /** Plaid's unique identifier for a Plaid Ledger Balance. */
    ledger_id?: string | null;
    /** Plaid's unique identifier for the ledger event. */
    ledger_event_id?: string | null;
    source_type?: LedgerEventSourceType;
    /** Plaid's unique identifier for a transfer, sweep, or refund. */
    source_id?: string | null;
    /** The maximum number of transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned. */
    count?: number | null;
    /** The offset into the list of transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 events will be returned. */
    offset?: number | null;
  }) => Promise<TransferLedgerEventListResponse>;

  /**
   * Use the `/bank_transfer/event/list` endpoint to get a list of Plaid-initiated ACH or bank transfer events based on specified filter criteria. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).
   * @see /api/products/auth#bank_transfereventlist
   */
  bankTransferEventList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    start_date?: string | null;
    /** The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    end_date?: string | null;
    /** Plaid’s unique identifier for a bank transfer. */
    bank_transfer_id?: string | null;
    /** The account ID to get events for all transactions to/from an account. */
    account_id?: string | null;
    bank_transfer_type?: BankTransferEventListBankTransferType;
    /** Filter events by event type. */
    event_types?: (BankTransferEventType)[];
    /** The maximum number of bank transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned. */
    count?: number | null;
    /** The offset into the list of bank transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 bank transfer events will be returned. */
    offset?: number | null;
    /** The origination account ID to get events for transfers from a specific origination account. */
    origination_account_id?: string | null;
    direction?: BankTransferEventListDirection;
  }) => Promise<BankTransferEventListResponse>;

  /**
   * `/transfer/event/sync` allows you to request up to the next 500 transfer events that happened after a specific `event_id`. Use the `/transfer/event/sync` endpoint to guarantee you have seen all transfer events.
   * @see /api/products/transfer/reading-transfers/#transfereventsync
   */
  transferEventSync: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially. */
    after_id: number;
    /** The maximum number of transfer events to return. */
    count?: number | null;
  }) => Promise<TransferEventSyncResponse>;

  /**
   * `/bank_transfer/event/sync` allows you to request up to the next 25 Plaid-initiated bank transfer events that happened after a specific `event_id`. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).
   * @see /api/products/auth/#bank_transfereventsync
   */
  bankTransferEventSync: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially. */
    after_id: number;
    /** The maximum number of bank transfer events to return. */
    count?: number | null;
  }) => Promise<BankTransferEventSyncResponse>;

  /**
   * The `/transfer/sweep/get` endpoint fetches a sweep corresponding to the given `sweep_id`.
   * @see /api/products/transfer/reading-transfers/#transfersweepget
   */
  transferSweepGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Plaid's unique identifier for the sweep (UUID) or a shortened form consisting of the first 8 characters of the identifier (8-digit hexadecimal string). */
    sweep_id: string;
  }) => Promise<TransferSweepGetResponse>;

  /**
   * The `/bank_transfer/sweep/get` endpoint fetches information about the sweep corresponding to the given `sweep_id`.
   * @see /api/products/transfer/#bank_transfersweepget
   */
  bankTransferSweepGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Identifier of the sweep. */
    sweep_id: string;
  }) => Promise<BankTransferSweepGetResponse>;

  /**
   * The `/transfer/sweep/list` endpoint fetches sweeps matching the given filters.
   * @see /api/products/transfer/reading-transfers/#transfersweeplist
   */
  transferSweepList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start `created` datetime of sweeps to return (RFC 3339 format). */
    start_date?: string | null;
    /** The end `created` datetime of sweeps to return (RFC 3339 format). */
    end_date?: string | null;
    /** The maximum number of sweeps to return. */
    count?: number | null;
    /** The number of sweeps to skip before returning results. */
    offset?: number;
    /** Filter sweeps to only those with the specified amount. */
    amount?: string | null;
    status?: SweepStatus;
    /** Filter sweeps to only those with the specified originator client. */
    originator_client_id?: string | null;
    /** Filter sweeps to only those with the specified `funding_account_id`. */
    funding_account_id?: string | null;
    /** Filter sweeps to only those with the included `transfer_id`. */
    transfer_id?: string | null;
    trigger?: SweepTrigger;
  }) => Promise<TransferSweepListResponse>;

  /**
   * The `/bank_transfer/sweep/list` endpoint fetches information about the sweeps matching the given filters.
   * @see /api/products/transfer/#bank_transfersweeplist
   */
  bankTransferSweepList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** If multiple origination accounts are available, `origination_account_id` must be used to specify the account that the sweeps belong to. */
    origination_account_id?: string | null;
    /** The start `created` datetime of sweeps to return (RFC 3339 format). */
    start_time?: string | null;
    /** The end `created` datetime of sweeps to return (RFC 3339 format). */
    end_time?: string | null;
    /** The maximum number of sweeps to return. */
    count?: number | null;
  }) => Promise<BankTransferSweepListResponse>;

  /**
   * Use the `/bank_transfer/balance/get` endpoint to see the available balance in your bank transfer account. Debit transfers increase this balance once their status is posted. Credit transfers decrease this balance when they are created.  The transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.  Note that this endpoint can only be used with FBO accounts, when using Bank Transfers in the Full Service configuration. It cannot be used on your own account when using Bank Transfers in the BTS Platform configuration.
   * @see /bank-transfers/reference#bank_transferbalanceget
   */
  bankTransferBalanceGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** If multiple origination accounts are available, `origination_account_id` must be used to specify the account for which balance will be returned. */
    origination_account_id?: string | null;
  }) => Promise<BankTransferBalanceGetResponse>;

  /**
   * As an alternative to adding Items via Link, you can also use the `/bank_transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Bank Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/bank_transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid Account Manager.
   * @see /bank-transfers/reference#bank_transfermigrate_account
   */
  bankTransferMigrateAccount: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The user's account number. */
    account_number: string;
    /** The user's routing number. */
    routing_number: string;
    /** The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`. */
    wire_routing_number?: string;
    /** The type of the bank account (`checking` or `savings`). */
    account_type: string;
  }) => Promise<BankTransferMigrateAccountResponse>;

  /**
   * As an alternative to adding Items via Link, you can also use the `/transfer/migrate_account` endpoint to migrate previously-verified account and routing numbers to Plaid Items. This endpoint is also required when adding an Item for use with wire transfers; if you intend to create wire transfers on this account, you must provide `wire_routing_number`. Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid Account Manager or [Support](https://dashboard.plaid.com/support).
   * @see /api/products/transfer/account-linking/#transfermigrate_account
   */
  transferMigrateAccount: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The user's account number. */
    account_number: string;
    /** The user's routing number. */
    routing_number: string;
    /** The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`. This field must be set for the created item to be eligible for wire transfers. */
    wire_routing_number?: string;
    /** The type of the bank account (`checking` or `savings`). */
    account_type: string;
  }) => Promise<TransferMigrateAccountResponse>;

  /**
   * Use the `/transfer/intent/create` endpoint to generate a transfer intent object and invoke the Transfer UI.
   * @see /api/products/transfer/account-linking/#transferintentcreate
   */
  transferIntentCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Plaid `account_id` corresponding to the end-user account that will be debited or credited. */
    account_id?: string | null;
    funding_account_id?: TransferMigratedFundingAccountIdRequest;
    mode: TransferIntentCreateMode;
    network?: TransferIntentCreateNetwork;
    amount: TransferAmount;
    /** A description for the underlying transfer. Maximum of 15 characters. */
    description: string;
    ach_class?: AchClass;
    /** Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used. */
    origination_account_id?: string | null;
    user: TransferUserInRequest;
    metadata?: TransferMetadata;
    /** The currency of the transfer amount, e.g. "USD" */
    iso_currency_code?: string;
    /** When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only). */
    require_guarantee?: boolean | null;
  }) => Promise<TransferIntentCreateResponse>;

  /**
   * Use the `/transfer/intent/get` endpoint to retrieve more information about a transfer intent.
   * @see /api/products/transfer/account-linking/#transferintentget
   */
  transferIntentGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Plaid's unique identifier for a transfer intent object. */
    transfer_intent_id: string;
  }) => Promise<TransferIntentGetResponse>;

  /**
   * The `/transfer/repayment/list` endpoint fetches repayments matching the given filters. Repayments are returned in reverse-chronological order (most recent first) starting at the given `start_time`.
   * @see /api/products/transfer/#transferrepaymentlist
   */
  transferRepaymentList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start `created` datetime of repayments to return (RFC 3339 format). */
    start_date?: string | null;
    /** The end `created` datetime of repayments to return (RFC 3339 format). */
    end_date?: string | null;
    /** The maximum number of repayments to return. */
    count?: number | null;
    /** The number of repayments to skip before returning results. */
    offset?: number;
  }) => Promise<TransferRepaymentListResponse>;

  /**
   * The `/transfer/repayment/return/list` endpoint retrieves the set of returns that were batched together into the specified repayment. The sum of amounts of returns retrieved by this request equals the amount of the repayment.
   * @see /api/products/transfer/#transferrepaymentreturnlist
   */
  transferRepaymentReturnList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Identifier of the repayment to query. */
    repayment_id: string;
    /** The maximum number of repayments to return. */
    count?: number | null;
    /** The number of repayments to skip before returning results. */
    offset?: number;
  }) => Promise<TransferRepaymentReturnListResponse>;

  /**
   * Use the `/transfer/platform/requirement/submit` endpoint to submit additional onboarding information that is needed by Plaid to approve or decline the originator. See [Requirement type schema documentation](https://docs.google.com/document/d/1NEQkTD0sVK50iAQi6xHigrexDUxZ4QxXqSEfV_FFTiU/) for a list of requirement types and possible values.
   * @see /api/products/transfer/platform-payments/#transferplatformrequirementsubmit
   */
  transferPlatformRequirementSubmit: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The client ID of the originator */
    originator_client_id: string;
    /** Use the `/transfer/platform/requirement/submit` endpoint to submit a list of requirement submissions that all relate to the originator. Must contain between 1 and 50 requirement submissions. See [Requirement type schema documentation](https://docs.google.com/document/d/1NEQkTD0sVK50iAQi6xHigrexDUxZ4QxXqSEfV_FFTiU/) for a list of requirements and possible values. */
    requirement_submissions: (TransferPlatformRequirementSubmission)[];
  }) => Promise<TransferPlatformRequirementSubmitResponse>;

  /**
   * Use the `/transfer/originator/create` endpoint to create a new originator and return an `originator_client_id`.
   * @see /api/products/transfer/platform-payments/#transferoriginatorcreate
   */
  transferOriginatorCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The company name of the end customer being created. This will be displayed in public-facing surfaces, e.g. Plaid Dashboard. */
    company_name: string;
  }) => Promise<TransferOriginatorCreateResponse>;

  /**
   * The `/transfer/questionnaire/create` endpoint generates a Plaid-hosted onboarding UI URL. Redirect the originator to this URL to provide their due diligence information and agree to Plaid’s terms for ACH money movement.
   * @see /api/products/transfer/platform-payments/#transferquestionnairecreate
   */
  transferQuestionnaireCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Client ID of the end customer. */
    originator_client_id: string;
    /** URL the end customer will be redirected to after completing questions in Plaid-hosted onboarding flow. */
    redirect_uri: string;
  }) => Promise<TransferQuestionnaireCreateResponse>;

  /**
   * Use the `/transfer/diligence/submit` endpoint to submit transfer diligence on behalf of the originator (i.e., the end customer).
   * @see /api/products/transfer/platform-payments/#transferdiligencesubmit
   */
  transferDiligenceSubmit: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Client ID of the originator whose diligence that you want to submit. */
    originator_client_id: string;
    originator_diligence: TransferOriginatorDiligence;
  }) => Promise<TransferDiligenceSubmitResponse>;

  /**
   * Third-party sender customers can use `/transfer/diligence/document/upload` endpoint to upload a document on behalf of its end customer (i.e. originator) to Plaid. You’ll need to send a request of type multipart/form-data. You must provide the `client_id` in the `PLAID-CLIENT-ID` header and `secret` in the `PLAID-SECRET` header.
   * @see /api/products/transfer/platform-payments/#transferdiligencedocumentupload
   */
  transferDiligenceDocumentUpload: (input: {
    /** The Client ID of the originator whose document that you want to upload. */
    originator_client_id: string;
    /** A file to upload. The file size must be less than 20MB. Supported file extensions: .pdf. */
    file: string;
    purpose: TransferDocumentPurpose;
  }) => Promise<TransferDiligenceDocumentUploadResponse>;

  /**
   * The `/transfer/originator/get` endpoint gets status updates for an originator's onboarding process. This information is also available via the Transfer page on the Plaid dashboard.
   * @see /api/products/transfer/platform-payments/#transferoriginatorget
   */
  transferOriginatorGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Client ID of the end customer (i.e. the originator). */
    originator_client_id: string;
  }) => Promise<TransferOriginatorGetResponse>;

  /**
   * The `/transfer/originator/list` endpoint gets status updates for all of your originators' onboarding. This information is also available via the Plaid dashboard.
   * @see /api/products/transfer/platform-payments/#transferoriginatorlist
   */
  transferOriginatorList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The maximum number of originators to return. */
    count?: number | null;
    /** The number of originators to skip before returning results. */
    offset?: number | null;
  }) => Promise<TransferOriginatorListResponse>;

  /**
   * Use the `/transfer/refund/create` endpoint to create a refund for a transfer. A transfer can be refunded if the transfer was initiated in the past 180 days.  Refunds come out of the available balance of the ledger used for the original debit transfer. If there are not enough funds in the available balance to cover the refund amount, the refund will be rejected. You can create a refund at any time. Plaid does not impose any hold time on refunds.  A refund can still be issued even if the Item's `access_token` is no longer valid (e.g. if the user revoked OAuth consent or the Item was deleted via `/item/remove`), as long as the account and routing number pair used to make the original transaction is still valid. A refund cannot be issued if the Item has an [invalidated TAN](https://plaid.com/docs/auth/#tokenized-account-numbers), which can occur at Chase or PNC.
   * @see /api/products/transfer/refunds/#transferrefundcreate
   */
  transferRefundCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    transfer_id: TransferIdForRefund;
    amount: TransferRefundAmount;
    idempotency_key: TransferRefundIdempotencyKey;
  }) => Promise<TransferRefundCreateResponse>;

  /**
   * The `/transfer/refund/get` endpoint fetches information about the refund corresponding to the given `refund_id`.
   * @see /api/products/transfer/refunds/#transferrefundget
   */
  transferRefundGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    refund_id: TransferRefundId;
  }) => Promise<TransferRefundGetResponse>;

  /**
   * Use the `/transfer/refund/cancel` endpoint to cancel a refund.  A refund is eligible for cancellation if it has not yet been submitted to the payment network.
   * @see /api/products/transfer/refunds/#transferrefundcancel
   */
  transferRefundCancel: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    refund_id: TransferRefundId;
  }) => Promise<TransferRefundCancelResponse>;

  /**
   * Use the `/transfer/platform/originator/create` endpoint to submit information about the originator you are onboarding, including the originator's agreement to the required legal terms.
   * @see /api/products/transfer/platform-payments/#transferplatformoriginatorcreate
   */
  transferPlatformOriginatorCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    originator_client_id: TransferPlatformOriginatorClientId;
    tos_acceptance_metadata: TransferPlatformTosAcceptanceMetadata;
    /** ISO8601 timestamp indicating the most recent time the platform collected onboarding data from the originator */
    originator_reviewed_at: string;
    /** The webhook URL to which a `PLATFORM_ONBOARDING_UPDATE` webhook should be sent. */
    webhook?: string;
  }) => Promise<TransferPlatformOriginatorCreateResponse>;

  /**
   * Use the `/transfer/platform/person/create` endpoint to create a person associated with an originator (e.g. beneficial owner or control person) and optionally submit personal identification information for them.
   * @see /api/products/transfer/platform-payments/#transferplatformpersoncreate
   */
  transferPlatformPersonCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    originator_client_id: TransferPlatformOriginatorClientId;
    name?: TransferPlatformPersonName;
    /** A valid email address. Must not have leading or trailing spaces. */
    email_address?: string;
    /** A valid phone number in E.164 format. Phone number input may be validated against valid number ranges; number strings that do not match a real-world phone numbering scheme may cause the request to fail, even in the Sandbox test environment. */
    phone_number?: string;
    address?: TransferPlatformPersonAddress;
    id_number?: TransferPlatformPersonIdNumber;
    /** The date of birth of the person. Formatted as YYYY-MM-DD. */
    date_of_birth?: string;
    /** The relationship between this person and the originator they are related to. */
    relationship_to_originator?: string;
    /** The percentage of ownership this person has in the onboarding business. Only applicable to beneficial owners with 25% or more ownership. */
    ownership_percentage?: number;
    /** The title of the person at the business. Only applicable to control persons - for example, "CEO", "President", "Owner", etc. */
    title?: string;
  }) => Promise<TransferPlatformPersonCreateResponse>;

  /**
   * Use the `/sandbox/bank_transfer/simulate` endpoint to simulate a bank transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/bank_transfer/event/sync` or `/bank_transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.
   * @see /bank-transfers/reference/#sandboxbank_transfersimulate
   */
  sandboxBankTransferSimulate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    bank_transfer_id: BankTransferId;
    /** The asynchronous event to be simulated. May be: `posted`, `failed`, or `reversed`.  An error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:  `pending` --> `failed`  `pending` --> `posted`  `posted` --> `reversed`  */
    event_type: string;
    failure_reason?: BankTransferFailure;
  }) => Promise<SandboxBankTransferSimulateResponse>;

  /**
   * Use the `/sandbox/transfer/sweep/simulate` endpoint to create a sweep and associated events in the Sandbox environment. Upon calling this endpoint, all transfers with a sweep status of `swept` will become `swept_settled`, all `posted` or `pending` transfers with a sweep status of `unswept` will become `swept`, and all `returned` transfers with a sweep status of `swept` will become `return_swept`.
   * @see /api/sandbox/#sandboxtransfersweepsimulate
   */
  sandboxTransferSweepSimulate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Plaid’s unique identifier for a test clock. If provided, the sweep to be simulated is created on the day of the `virtual_time` on the `test_clock`. If the date of `virtual_time` is on weekend or a federal holiday, the next available banking day is used. */
    test_clock_id?: string | null;
    /** The webhook URL to which a `TRANSFER_EVENTS_UPDATE` webhook should be sent. */
    webhook?: string;
  }) => Promise<SandboxTransferSweepSimulateResponse>;

  /**
   * Use the `/sandbox/transfer/simulate` endpoint to simulate a transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.
   * @see /api/sandbox/#sandboxtransfersimulate
   */
  sandboxTransferSimulate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    transfer_id: TransferId;
    /** Plaid’s unique identifier for a test clock. If provided, the event to be simulated is created at the `virtual_time` on the provided `test_clock`. */
    test_clock_id?: string | null;
    /** The asynchronous event to be simulated. May be: `posted`, `settled`, `failed`, `funds_available`, or `returned`.  An error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:  `pending` --> `failed`  `pending` --> `posted`  `posted` --> `returned`  `posted` --> `settled`  `settled` --> `funds_available` (only applicable to ACH debits.)  */
    event_type: string;
    failure_reason?: TransferFailure;
    /** The webhook URL to which a `TRANSFER_EVENTS_UPDATE` webhook should be sent. */
    webhook?: string;
  }) => Promise<SandboxTransferSimulateResponse>;

  /**
   * Use the `/sandbox/transfer/refund/simulate` endpoint to simulate a refund event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.
   * @see /api/sandbox/#sandboxtransferrefundsimulate
   */
  sandboxTransferRefundSimulate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    refund_id: TransferRefundId;
    /** Plaid’s unique identifier for a test clock. If provided, the event to be simulated is created at the `virtual_time` on the provided `test_clock`. */
    test_clock_id?: string | null;
    /** The asynchronous event to be simulated. May be: `refund.posted`, `refund.settled`, `refund.failed`, or `refund.returned`.  An error will be returned if the event type is incompatible with the current refund status. Compatible status --> event type transitions include:  `refund.pending` --> `refund.failed`  `refund.pending` --> `refund.posted`  `refund.posted` --> `refund.returned`  `refund.posted` --> `refund.settled`  `refund.posted` events can only be simulated if the refunded transfer has been transitioned to settled. This mimics the ordering of events in Production.  */
    event_type: string;
    failure_reason?: TransferFailure;
    /** The webhook URL to which a `TRANSFER_EVENTS_UPDATE` webhook should be sent. */
    webhook?: string;
  }) => Promise<SandboxTransferRefundSimulateResponse>;

  /**
   * Use the `/sandbox/transfer/ledger/simulate_available` endpoint to simulate converting pending balance to available balance for all originators in the Sandbox environment.
   * @see /api/sandbox/#sandboxtransferledgersimulate_available
   */
  sandboxTransferLedgerSimulateAvailable: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Specify which ledger balance to simulate converting pending balance to available balance. If this field is left blank, this will default to id of the default ledger balance. */
    ledger_id?: string | null;
    /** Client ID of the end customer (i.e. the originator). Only applicable to Transfer for Platforms customers. */
    originator_client_id?: string | null;
    /** Plaid’s unique identifier for a test clock. If provided, only the pending balance that is due before the `virtual_timestamp` on the test clock will be converted. */
    test_clock_id?: string | null;
    /** The webhook URL to which a `TRANSFER_EVENTS_UPDATE` webhook should be sent. */
    webhook?: string;
  }) => Promise<SandboxTransferLedgerSimulateAvailableResponse>;

  /**
   * Use the `/sandbox/transfer/ledger/deposit/simulate` endpoint to simulate a ledger deposit event in the Sandbox environment.
   * @see /api/sandbox/#sandboxtransferledgerdepositsimulate
   */
  sandboxTransferLedgerDepositSimulate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    sweep_id: TransferSweepId;
    event_type: TransferLedgerSweepSimulateEventType;
    failure_reason?: TransferFailure;
  }) => Promise<SandboxTransferLedgerDepositSimulateResponse>;

  /**
   * Use the `/sandbox/transfer/ledger/withdraw/simulate` endpoint to simulate a ledger withdraw event in the Sandbox environment.
   * @see /api/sandbox/#sandboxtransferledgerwithdrawsimulate
   */
  sandboxTransferLedgerWithdrawSimulate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    sweep_id: TransferSweepId;
    event_type: TransferLedgerSweepSimulateEventType;
    failure_reason?: TransferFailure;
  }) => Promise<SandboxTransferLedgerWithdrawSimulateResponse>;

  /**
   * Use the `/sandbox/transfer/repayment/simulate` endpoint to trigger the creation of a repayment. As a side effect of calling this route, a repayment is created that includes all unreimbursed returns of guaranteed transfers. If there are no such returns, an 400 error is returned.
   * @see /api/sandbox/#sandboxtransferrepaymentsimulate
   */
  sandboxTransferRepaymentSimulate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<SandboxTransferRepaymentSimulateResponse>;

  /**
   * Use the `/sandbox/transfer/fire_webhook` endpoint to manually trigger a `TRANSFER_EVENTS_UPDATE` webhook in the Sandbox environment.
   * @see /api/sandbox/#sandboxtransferfire_webhook
   */
  sandboxTransferFireWebhook: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The URL to which the webhook should be sent. */
    webhook: string;
  }) => Promise<SandboxTransferFireWebhookResponse>;

  /**
   * Use the `/sandbox/transfer/test_clock/create` endpoint to create a `test_clock` in the Sandbox environment.  A test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. Test clocks are used for testing recurring transfers in Sandbox.  A test clock can be associated with up to 5 recurring transfers.
   * @see /api/sandbox/#sandboxtransfertest_clockcreate
   */
  sandboxTransferTestClockCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The virtual timestamp on the test clock. If not provided, the current timestamp will be used. This will be of the form `2006-01-02T15:04:05Z`. */
    virtual_time?: string | null;
  }) => Promise<SandboxTransferTestClockCreateResponse>;

  /**
   * Use the `/sandbox/transfer/test_clock/advance` endpoint to advance a `test_clock` in the Sandbox environment.  A test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. A test clock can be advanced by incrementing `virtual_time`, but may never go back to a lower `virtual_time`.  If a test clock is advanced, we will simulate the changes that ought to occur during the time that elapsed.  For example, a client creates a weekly recurring transfer with a test clock set at t. When the client advances the test clock by setting `virtual_time` = t + 15 days, 2 new originations should be created, along with the webhook events.  The advancement of the test clock from its current `virtual_time` should be limited such that there are no more than 20 originations resulting from the advance operation on each `recurring_transfer` associated with the `test_clock`.  For example, if the recurring transfer associated with this test clock originates once every 4 weeks, you can advance the `virtual_time` up to 80 weeks on each API call.
   * @see /api/sandbox/#sandboxtransfertest_clockadvance
   */
  sandboxTransferTestClockAdvance: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    test_clock_id: TransferTestClockId;
    new_virtual_time: VirtualTime;
  }) => Promise<SandboxTransferTestClockAdvanceResponse>;

  /**
   * Use the `/sandbox/transfer/test_clock/get` endpoint to get a `test_clock` in the Sandbox environment.
   * @see /api/sandbox/#sandboxtransfertest_clockget
   */
  sandboxTransferTestClockGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    test_clock_id: TransferTestClockId;
  }) => Promise<SandboxTransferTestClockGetResponse>;

  /**
   * Use the `/sandbox/transfer/test_clock/list` endpoint to see a list of all your test clocks in the Sandbox environment, by ascending `virtual_time`. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired test clocks.
   * @see /api/sandbox/#sandboxtransfertest_clocklist
   */
  sandboxTransferTestClockList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The start virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    start_virtual_time?: string | null;
    /** The end virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
    end_virtual_time?: string | null;
    /** The maximum number of test clocks to return. */
    count?: number | null;
    /** The number of test clocks to skip before returning results. */
    offset?: number;
  }) => Promise<SandboxTransferTestClockListResponse>;

  /**
   * `/sandbox/payment_profile/reset_login/` forces a Payment Profile into a state where the login is no longer valid. This makes it easy to test update mode for Payment Profile in the Sandbox environment.   After calling `/sandbox/payment_profile/reset_login`, calls to the `/transfer/authorization/create` with the Payment Profile will result in a `decision_rationale` `PAYMENT_PROFILE_LOGIN_REQUIRED`. You can then use update mode for Payment Profile to restore it into a good state.   In order to invoke this endpoint, you must first [create a Payment Profile](https://plaid.com/docs/transfer/add-to-app/#create-a-payment-profile-optional) and [go through the Link flow](https://plaid.com/docs/transfer/add-to-app/#create-a-link-token).
   * @see /api/sandbox/#sandboxpayment_profilereset_login
   */
  sandboxPaymentProfileResetLogin: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    payment_profile_token: PaymentProfileToken;
  }) => Promise<SandboxPaymentProfileResetLoginResponse>;

  /**
   * Use the `/sandbox/payment/simulate` endpoint to simulate various payment events in the Sandbox environment. This endpoint will trigger the corresponding payment status webhook.
   * @see /api/sandbox/#sandboxpaymentsimulate
   */
  sandboxPaymentSimulate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the payment to simulate */
    payment_id: string;
    /** The webhook url to use for any payment events triggered by the simulated status change. */
    webhook: string;
    /** The status to set the payment to.  Valid statuses include: - `PAYMENT_STATUS_INITIATED` - `PAYMENT_STATUS_INSUFFICIENT_FUNDS` - `PAYMENT_STATUS_FAILED` - `PAYMENT_STATUS_EXECUTED` - `PAYMENT_STATUS_SETTLED` - `PAYMENT_STATUS_CANCELLED` - `PAYMENT_STATUS_REJECTED` */
    status: string;
  }) => Promise<SandboxPaymentSimulateResponse>;

  /**
   * `/employers/search` allows you the ability to search Plaid’s database of known employers, for use with Deposit Switch. You can use this endpoint to look up a user's employer in order to confirm that they are supported. Users with non-supported employers can then be routed out of the Deposit Switch flow.  The data in the employer database is currently limited. As the Deposit Switch and Income products progress through their respective beta periods, more employers are being regularly added. Because the employer database is frequently updated, we recommend that you do not cache or store data from this endpoint for more than a day.
   * @see /api/employers/#employerssearch
   */
  employersSearch: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The employer name to be searched for. */
    query: string;
    /** The Plaid products the returned employers should support. Currently, this field must be set to `"deposit_switch"`. */
    products: (string)[];
  }) => Promise<EmployersSearchResponse>;

  /**
   * `/income/verification/create` begins the income verification process by returning an `income_verification_id`. You can then provide the `income_verification_id` to `/link/token/create` under the `income_verification` parameter in order to create a Link instance that will prompt the user to go through the income verification flow. Plaid will fire an `INCOME` webhook once the user completes the Payroll Income flow, or when the uploaded documents in the Document Income flow have finished processing. 
   * @see /api/products/income/#incomeverificationcreate
   */
  incomeVerificationCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The URL endpoint to which Plaid should send webhooks related to the progress of the income verification process. */
    webhook: string;
    /** The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow. */
    precheck_id?: string;
    options?: IncomeVerificationCreateRequestOptions;
  }) => Promise<IncomeVerificationCreateResponse>;

  /**
   * `/income/verification/paystubs/get` returns the information collected from the paystubs that were used to verify an end user's income. It can be called once the status of the verification has been set to `VERIFICATION_STATUS_PROCESSING_COMPLETE`, as reported by the `INCOME: verification_status` webhook. Attempting to call the endpoint before verification has been completed will result in an error.  This endpoint has been deprecated; new integrations should use `/credit/payroll_income/get` instead.
   * @see /api/products/income/#incomeverificationpaystubsget
   */
  incomeVerificationPaystubsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the verification for which to get paystub information. */
    income_verification_id?: string | null;
    access_token?: AccessTokenNullable;
  }) => Promise<IncomeVerificationPaystubsGetResponse>;

  /**
   * `/income/verification/documents/download` provides the ability to download the source documents associated with the verification.  If Document Income was used, the documents will be those the user provided in Link. For Payroll Income, the most recent files available for download from the payroll provider will be available from this endpoint.  The response to `/income/verification/documents/download` is a ZIP file in binary data. If a `document_id` is passed, a single document will be contained in this file. If not, the response will contain all documents associated with the verification.  The `request_id` is returned in the `Plaid-Request-ID` header.
   * @see /api/products/income/#incomeverificationdocumentsdownload
   */
  incomeVerificationDocumentsDownload: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the verification. */
    income_verification_id?: string | null;
    access_token?: AccessTokenNullable;
    /** The document ID to download. If passed, a single document will be returned in the resulting zip file, rather than all document */
    document_id?: string | null;
  }) => Promise<string>;

  /**
   * `/income/verification/taxforms/get` returns the information collected from forms that were used to verify an end user''s income. It can be called once the status of the verification has been set to `VERIFICATION_STATUS_PROCESSING_COMPLETE`, as reported by the `INCOME: verification_status` webhook. Attempting to call the endpoint before verification has been completed will result in an error.  This endpoint has been deprecated; new integrations should use `/credit/payroll_income/get` instead.
   * @see /api/products/income/#incomeverificationtaxformsget
   */
  incomeVerificationTaxformsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the verification. */
    income_verification_id?: string | null;
    access_token?: AccessTokenNullable;
  }) => Promise<IncomeVerificationTaxformsGetResponse>;

  /**
   * `/income/verification/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification and returns a `precheck_id` that can be provided to `/link/token/create`. If the user is eligible for digital verification, providing the `precheck_id` in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the `precheck_id` can still be provided to `/link/token/create` and the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.  While all request fields are optional, providing either `employer` or `transactions_access_tokens` data will increase the chance of receiving a useful result.  This endpoint has been deprecated; new integrations should use `/credit/payroll_income/precheck` instead.
   * @see /api/products/income/#incomeverificationprecheck
   */
  incomeVerificationPrecheck: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user?: IncomeVerificationPrecheckUser;
    employer?: IncomeVerificationPrecheckEmployer;
    payroll_institution?: IncomeVerificationPrecheckPayrollInstitution;
    transactions_access_token?: AccessTokenNullable;
    /** An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product. */
    transactions_access_tokens?: (AccessToken)[];
    us_military_info?: IncomeVerificationPrecheckMilitaryInfo;
  }) => Promise<IncomeVerificationPrecheckResponse>;

  /**
   * `/employment/verification/get` returns a list of employments through a user payroll that was verified by an end user.  This endpoint has been deprecated; new integrations should use `/credit/employment/get` instead.
   * @see /api/products/income/#employmentverificationget
   */
  employmentVerificationGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
  }) => Promise<EmploymentVerificationGetResponse>;

  /**
   * Plaid can create an Audit Copy token of an Asset Report and/or Income Report to share with a participating Government Sponsored Entity (GSE) if you participate in Fannie Mae's Day 1 Certainty™ program or utilize Freddie Mac's Loan Product Advisor® (LPA®) Asset and Income Modeler (AIM). An Audit Copy token contains the same underlying data as the Asset Report and/or Income Report (result of `/credit/payroll_income/get`).  Use the `/credit/audit_copy_token/create` endpoint to create an `audit_copy_token` and then pass that token to the GSE who needs access.
   * @see /api/products/income/#creditaudit_copy_tokencreate
   */
  creditAuditCopyTokenCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** List of report tokens; can include at most one VOA/standard Asset Report tokens and one VOE Asset Report Token. */
    report_tokens: (string)[];
  }) => Promise<CreditAuditCopyTokenCreateResponse>;

  /**
   * The `/credit/audit_copy_token/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Report data and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.
   * @see /api/products/income/#creditaudit_copy_tokenremove
   */
  creditReportAuditCopyRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `audit_copy_token` granting access to the Audit Copy you would like to revoke. */
    audit_copy_token: string;
  }) => Promise<CreditAuditCopyTokenRemoveResponse>;

  /**
   * The `credit/asset_report/freddie_mac/get` endpoint retrieves the Asset Report in Freddie Mac's JSON format.
   * @see /none/
   */
  creditAssetReportFreddieMacGet: (input: {
    /** A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely. */
    audit_copy_token: string;
    client_id?: ApiClientId;
    secret?: ApiSecret;
    [key: string]: unknown;
  }) => Promise<AssetReportFreddieGetResponse>;

  /**
   * The `credit/asset_report/freddie_mac/get` endpoint retrieves the Verification of Assets and Verification of Employment reports.
   * @see /none/
   */
  creditFreddieMacReportsGet: (input: {
    /** A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely. */
    audit_copy_token: string;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<CreditFreddieMacReportsGetResponse>;

  /**
   * `/credit/bank_employment/get` returns the employment report(s) derived from bank transaction data for a specified user.
   * @see /api/products/income/#creditbank_employmentget
   */
  creditBankEmploymentGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
  }) => Promise<CreditBankEmploymentGetResponse>;

  /**
   * `/credit/bank_income/get` returns the bank income report(s) for a specified user. A single report corresponds to all institutions linked in a single Link session. To include multiple institutions in a single report, use [Multi-Item Link](https://plaid.com/docs/link/multi-item-link). To return older reports, use the `options.count` field.
   * @see /api/products/income/#creditbank_incomeget
   */
  creditBankIncomeGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    user_id?: NewUserId;
    options?: CreditBankIncomeGetRequestOptions;
  }) => Promise<CreditBankIncomeGetResponse>;

  /**
   * `/credit/bank_income/pdf/get` returns the most recent bank income report for a specified user in PDF format.  A single report corresponds to all institutions linked in a single Link session. To include multiple institutions in a single report, use [Multi-Item Link](https://plaid.com/docs/link/multi-item-link).
   * @see /api/products/income/#creditbank_incomepdfget
   */
  creditBankIncomePdfGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
    user_id?: NewUserId;
  }) => Promise<CreditBankIncomePdfGetResponse>;

  /**
   * `/credit/bank_income/refresh` is deprecated. The backend implementation was removed (returns an `Unimplemented` error at runtime), and the endpoint is no longer part of the documented API surface. To refresh Bank Income data for an existing user, send the user through Link Update Mode so they can confirm their income sources. For a fully backend refresh, migrate to CRA Income Insights and call `/cra/check_report/create`.
   * @see /api/products/income/#creditbank_incomerefresh
   */
  creditBankIncomeRefresh: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
    user_id?: NewUserId;
    options?: CreditBankIncomeRefreshRequestOptions;
  }) => Promise<CreditBankIncomeRefreshResponse>;

  /**
   * `/credit/bank_income/webhook/update` allows you to subscribe or unsubscribe a user for income webhook notifications. By default, all users start out unsubscribed.  If a user is subscribed, on significant changes to the user's income profile, you will receive a `BANK_INCOME_REFRESH_UPDATE` webhook, prompting you to refresh bank income data for the user.
   * @see /api/products/income/#creditbank_incomewebhookupdate
   */
  creditBankIncomeWebhookUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
    user_id?: NewUserId;
    /** Whether the user should be enabled for proactive webhook notifications when their income changes */
    enable_webhooks: boolean;
  }) => Promise<CreditBankIncomeWebhookUpdateResponse>;

  /**
   * `/credit/payroll_income/parsing_config/update` updates the parsing configuration for a document income verification.
   * @see /api/products/income/#creditpayroll_incomeparsing_configupdate
   */
  creditPayrollIncomeParsingConfigUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
    user_id?: NewUserId;
    item_id?: ItemId;
    /** The types of analysis to enable for the document income verification session */
    parsing_config: (IncomeVerificationDocParsingConfig)[];
    [key: string]: unknown;
  }) => Promise<CreditPayrollIncomeParsingConfigUpdateResponse>;

  /**
   * `/credit/bank_statements/uploads/get` returns parsed data from bank statements uploaded by users as part of the Document Income flow. If your account is not enabled for Document Parsing, contact your account manager to request access.
   * @see /api/products/income/#creditbank_statementsuploadsget
   */
  creditBankStatementsUploadsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
    options?: CreditBankStatementsUploadsGetRequestOptions;
  }) => Promise<CreditBankStatementsUploadsGetResponse>;

  /**
   * This endpoint gets payroll income information for a specific user, either as a result of the user connecting to their payroll provider or uploading a pay related document.
   * @see /api/products/income/#creditpayroll_incomeget
   */
  creditPayrollIncomeGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    user_id?: NewUserId;
    options?: CreditPayrollIncomeGetRequestOptions;
  }) => Promise<CreditPayrollIncomeGetResponse>;

  /**
   * `/credit/payroll_income/risk_signals/get` can be used as part of the Document Income flow to assess a user-uploaded document for signs of potential fraud or tampering. It returns a risk score for each uploaded document that indicates the likelihood of the document being fraudulent, in addition to details on the individual risk signals contributing to the score.  To trigger risk signal generation for an Item, call `/link/token/create` with `parsing_config` set to include `risk_signals`, or call `/credit/payroll_income/parsing_config/update`. Once risk signal generation has been triggered, `/credit/payroll_income/risk_signals/get` can be called at any time after the `INCOME_VERIFICATION_RISK_SIGNALS` webhook has been fired.  `/credit/payroll_income/risk_signals/get` is offered as an add-on to Document Income and is billed separately. To request access to this endpoint, submit a product access request or contact your Plaid account manager.
   * @see /api/products/income/#creditpayroll_incomerisk_signalsget
   */
  creditPayrollIncomeRiskSignalsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    user_id?: NewUserId;
  }) => Promise<CreditPayrollIncomeRiskSignalsGetResponse>;

  /**
   * `/credit/payroll_income/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification. If the user is eligible for digital verification, that information will be associated with the user token, and in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.  While all request fields are optional, providing `employer` data will increase the chance of receiving a useful result.  When testing in Sandbox, you can control the results by providing special test values in the `employer` and `access_tokens` fields. `employer_good` and `employer_bad` will result in `HIGH` and `LOW` confidence values, respectively. `employer_multi` will result in a `HIGH` confidence with multiple payroll options. Likewise, `access_good` and `access_bad` will result in `HIGH` and `LOW` confidence values, respectively. Any other value for `employer` and `access_tokens` in Sandbox will result in `UNKNOWN` confidence.
   * @see /api/products/income/#creditpayroll_incomeprecheck
   */
  creditPayrollIncomePrecheck: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    user_id?: NewUserId;
    /** An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product. */
    access_tokens?: (AccessToken)[];
    employer?: IncomeVerificationPrecheckEmployer;
    us_military_info?: IncomeVerificationPrecheckMilitaryInfo;
    payroll_institution?: IncomeVerificationPrecheckPayrollInstitution;
  }) => Promise<CreditPayrollIncomePrecheckResponse>;

  /**
   * `/credit/employment/get` returns a list of items with employment information from a user's payroll provider that was verified by an end user.
   * @see /api/products/income/#creditemploymentget
   */
  creditEmploymentGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
  }) => Promise<CreditEmploymentGetResponse>;

  /**
   * `/credit/payroll_income/refresh` refreshes a given digital payroll income verification.
   * @see /api/products/income/#creditpayroll_incomerefresh
   */
  creditPayrollIncomeRefresh: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token: UserToken;
    user_id?: NewUserId;
    options?: CreditPayrollIncomeRefreshRequestOptions;
  }) => Promise<CreditPayrollIncomeRefreshResponse>;

  /**
   * Plaid can share an Asset Report directly with a participating third party on your behalf. The shared Asset Report is the exact same Asset Report originally created in `/asset_report/create`.  To grant a third party access to an Asset Report, use the `/credit/relay/create` endpoint to create a `relay_token` and then pass that token to your third party. Each third party has its own `secondary_client_id`; for example, `ce5bd328dcd34123456`. You'll need to create a separate `relay_token` for each third party that needs access to the report on your behalf.
   * @see /api/products/assets/#creditrelaycreate
   */
  creditRelayCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** List of report token strings, with at most one token of each report type. Currently only Asset Report token is supported. */
    report_tokens: (string)[];
    /** The `secondary_client_id` is the client id of the third party with whom you would like to share the relay token. */
    secondary_client_id: string;
    /** URL to which Plaid will send webhooks when the Secondary Client successfully retrieves an Asset Report by calling `/credit/relay/get`. */
    webhook?: string | null;
  }) => Promise<CreditRelayCreateResponse>;

  /**
   * `/credit/relay/get` allows third parties to receive a report that was shared with them, using a `relay_token` that was created by the report owner.
   * @see /api/products/assets/#creditrelayget
   */
  creditRelayGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `relay_token` granting access to the report you would like to get. */
    relay_token: string;
    report_type: ReportType;
    /** `true` if you would like to retrieve the Asset Report with Insights, `false` otherwise. This field defaults to `false` if omitted. */
    include_insights?: boolean;
  }) => Promise<AssetReportGetResponse>;

  /**
   * `/credit/relay/pdf/get` allows third parties to receive a pdf report that was shared with them, using a `relay_token` that was created by the report owner.  The `/credit/relay/pdf/get` endpoint retrieves the Asset Report in PDF format. Before calling `/credit/relay/pdf/get`, you must first create the Asset Report using `/credit/relay/create` and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.  The response to `/credit/relay/pdf/get` is the PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.  [View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).
   * @see /api/products/assets/#creditrelaypdfget
   */
  creditRelayPdfGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `relay_token` granting access to the report you would like to get. */
    relay_token: string;
    report_type: ReportType;
  }) => Promise<CreditRelayPdfGetResponse>;

  /**
   * The `/credit/relay/refresh` endpoint allows third parties to refresh a report that was relayed to them, using a `relay_token` that was created by the report owner. A new report will be created with the original report parameters, but with the most recent data available based on the `days_requested` value of the original report.
   * @see /api/products/assets/#creditrelayrefresh
   */
  creditRelayRefresh: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `relay_token` granting access to the report you would like to refresh. */
    relay_token: string;
    report_type: ReportType;
    /** The URL registered to receive webhooks when the report of a relay token has been refreshed. */
    webhook?: string | null;
  }) => Promise<CreditRelayRefreshResponse>;

  /**
   * The `/credit/relay/remove` endpoint allows you to invalidate a `relay_token`. The third party holding the token will no longer be able to access or refresh the reports which the `relay_token` gives access to. The original report, associated Items, and other relay tokens that provide access to the same report are not affected and will remain accessible after removing the given `relay_token`.
   * @see /api/products/assets/#creditrelayremove
   */
  creditRelayRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `relay_token` you would like to revoke. */
    relay_token: string;
  }) => Promise<CreditRelayRemoveResponse>;

  /**
   * Use the `/sandbox/bank_transfer/fire_webhook` endpoint to manually trigger a Bank Transfers webhook in the Sandbox environment.
   * @see /bank-transfers/reference/#sandboxbank_transferfire_webhook
   */
  sandboxBankTransferFireWebhook: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The URL to which the webhook should be sent. */
    webhook: string;
  }) => Promise<SandboxBankTransferFireWebhookResponse>;

  /**
   * Use the `/sandbox/income/fire_webhook` endpoint to manually trigger a Payroll or Document Income webhook in the Sandbox environment.
   * @see /api/sandbox/#sandboxincomefire_webhook
   */
  sandboxIncomeFireWebhook: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The Item ID associated with the verification. */
    item_id: string;
    user_id?: UserId;
    /** The URL to which the webhook should be sent. */
    webhook: string;
    /** `VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.  `VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.  `VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review. */
    verification_status?: "VERIFICATION_STATUS_PROCESSING_COMPLETE" | "VERIFICATION_STATUS_PROCESSING_FAILED" | "VERIFICATION_STATUS_PENDING_APPROVAL";
    webhook_code: SandboxIncomeWebhookFireRequestWebhookCode;
  }) => Promise<SandboxIncomeFireWebhookResponse>;

  /**
   * Use the `/sandbox/bank_income/fire_webhook` endpoint to manually trigger a Bank Income webhook in the Sandbox environment.
   * @see /api/sandbox/#sandboxbankincomefire_webhook
   */
  sandboxBankIncomeFireWebhook: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The URL to which the webhook should be sent. If provided, this will override the URL set in the dashboard. */
    webhook_override?: string;
    webhook_code: SandboxBankIncomeWebhookFireRequestWebhookCode;
    webhook_fields: SandboxBankIncomeWebhookFireRequestWebhookFields;
  }) => Promise<SandboxBankIncomeFireWebhookResponse>;

  /**
   * Use the `/sandbox/cra/cashflow_updates/update` endpoint to manually trigger an update for Cash Flow Updates (Monitoring) in the Sandbox environment.
   * @see /api/sandbox/#sandboxcracashflow_updatesupdate
   */
  sandboxCraCashflowUpdatesUpdate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    user_token?: UserToken;
    /** Webhook codes corresponding to the Cash Flow Updates events to be simulated. */
    webhook_codes?: (CashFlowUpdatesEventWebhookCodes)[] | null;
    user_id?: NewUserId;
  }) => Promise<SandboxCraCashflowUpdatesUpdateResponse>;

  /**
   * Save the selected accounts when connecting to the Platypus Oauth institution
   */
  sandboxOauthSelectAccounts: (input: {
    oauth_state_id: string;
    accounts: (string)[];
  }) => Promise<SandboxOauthSelectAccountsResponse>;

  /**
   * Use `/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment and additional risk signals.  Before using `/signal/evaluate`, you must first [create a ruleset](https://plaid.com/docs/signal/signal-rules/) in the Dashboard under [**Signal->Rules**](https://dashboard.plaid.com/signal/risk-profiles).  `/signal/evaluate` can be used with either Signal Transaction Scores or the Balance product. Which product is used will be determined by the `ruleset_key` that you provide. For more details, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/).  Note: This request may have higher latency when using a Balance-only ruleset. This is because Plaid must communicate directly with the institution to request data. Balance-only rulesets may have latency of up to 30 seconds or more; if you encounter errors, you may find it necessary to adjust your timeout period when making requests.
   * @see /api/products/signal#signalevaluate
   */
  signalEvaluate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The Plaid `account_id` of the account that is the funding source for the proposed transaction. The `account_id` is returned in the `/accounts/get` endpoint as well as the [`onSuccess`](https://plaid.com/docs/link/ios/#link-ios-onsuccess-linkSuccess-metadata-accounts-id) callback metadata.  This will return an [`INVALID_ACCOUNT_ID`](https://plaid.com/docs/errors/invalid-input/#invalid_account_id) error if the account has been removed at the bank or if the `account_id` is no longer valid. */
    account_id: string;
    /** The unique ID that you would like to use to refer to this evaluation attempt - for example, a payment attempt ID. You will use this later to debug this evaluation, and/or report an ACH return, etc. The max length for this field is 36 characters. */
    client_transaction_id: string;
    /** The transaction amount, in USD (e.g. `102.05`) */
    amount: number;
    /** `true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing). When using a Balance-only ruleset, this field is ignored. This field is not currently used as part of Signal Transaction Score evaluations, but may be used in the future. */
    user_present?: boolean | null;
    /** A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. */
    client_user_id?: string;
    /** Use `true` if the ACH transaction is a part of recurring schedule (for example, a monthly repayment); `false` otherwise. When using a Balance-only ruleset, this field is ignored. */
    is_recurring?: boolean | null;
    /** The default ACH payment method to complete the transaction. When using a Balance-only ruleset, this field is ignored. `SAME_DAY_ACH`: Same Day ACH by Nacha. The debit transaction is processed and settled on the same day. `STANDARD_ACH`: Standard ACH by Nacha. `MULTIPLE_PAYMENT_METHODS`: If there is no default debit rail or there are multiple payment methods. Possible values:  `SAME_DAY_ACH`, `STANDARD_ACH`, `MULTIPLE_PAYMENT_METHODS` */
    default_payment_method?: string | null;
    user?: SignalUser;
    device?: SignalDevice;
    /** Specifying `risk_profile_key` is deprecated. Please provide `ruleset` instead. */
    risk_profile_key?: string | null;
    /** The key of the ruleset to use for evaluating this transaction. You can create a ruleset using the Plaid Dashboard, under [Signal->Rules](https://dashboard.plaid.com/signal/risk-profiles). If not provided, for all new customers as of October 15, 2025, the `default` ruleset will be used. For existing Signal Transaction Scores customers as of October 15, 2025, by default, no ruleset will be used if the `ruleset_key` is not provided. For more information, or to opt out of using rulesets, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/). */
    ruleset_key?: string | null;
  }) => Promise<SignalEvaluateResponse>;

  /**
   * Use `/signal/schedule` to schedule a planned ACH transaction.
   * @see none
   */
  signalSchedule: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
    /** The Plaid `account_id` of the account that is the funding source for the proposed transaction. The `account_id` is returned in the `/accounts/get` endpoint as well as the [`onSuccess`](https://plaid.com/docs/link/ios/#link-ios-onsuccess-linkSuccess-metadata-accounts-id) callback metadata.  This will return an [`INVALID_ACCOUNT_ID`](https://plaid.com/docs/errors/invalid-input/#invalid_account_id) error if the account has been removed at the bank or if the `account_id` is no longer valid. */
    account_id: string;
    /** The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters. */
    client_transaction_id: string;
    /** The transaction amount, in USD (e.g. `102.05`) */
    amount: number;
    default_payment_method?: SignalScheduleDefaultPaymentMethod;
  }) => Promise<SignalScheduleResponse>;

  /**
   * After you call `/signal/evaluate`, Plaid will normally infer the outcome from your Signal Rules. However, if you are not using Signal Rules, if the Signal Rules outcome was `REVIEW`, or if you take a different action than the one determined by the Signal Rules, you will need to call `/signal/decision/report`. This helps improve Signal Transaction Score accuracy for your account and is necessary for proper functioning of the rule performance and rule tuning capabilities in the Dashboard. If your effective decision changes after calling `/signal/decision/report` (for example, you indicated that you accepted a transaction, but later on, your payment processor rejected it, so it was never initiated), call `/signal/decision/report` again for the transaction to correct Plaid's records.  If you are using Plaid Transfer as your payment processor, you also do not need to call `/signal/decision/report`, as Plaid can infer outcomes from your Transfer activity.  If using a Balance-only ruleset, this endpoint will not impact scores (Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.
   * @see /api/products/signal#signaldecisionreport
   */
  signalDecisionReport: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate` */
    client_transaction_id: string;
    /** `true` if the ACH transaction was initiated, `false` otherwise.  This field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](https://plaid.com/docs/errors/invalid-request/#invalid_field) error. */
    initiated: boolean;
    /** The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.  For example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization. */
    days_funds_on_hold?: number | null;
    decision_outcome?: SignalDecisionOutcome;
    payment_method?: SignalPaymentMethod;
    /** The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05). */
    amount_instantly_available?: number | null;
    /** The date the ACH debit was submitted to the bank for processing (in ISO 8601 format: `YYYY-MM-DDTHH:mm:ssZ`). This field should correspond to the attempt initiated after the `/signal/schedule` call. */
    submitted_at?: string;
  }) => Promise<SignalDecisionReportResponse>;

  /**
   * Call the `/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trends into your scores and tune rule logic. If using a Balance-only ruleset, this endpoint will not impact scores (as Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.
   * @see /api/products/signal#signalreturnreport
   */
  signalReturnReport: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate` or `/accounts/balance/get`. */
    client_transaction_id: string;
    /** Must be a valid ACH return code (e.g. "R01")  If formatted incorrectly, this will result in an [`INVALID_FIELD`](https://plaid.com/docs/errors/invalid-request/#invalid_field) error. */
    return_code: string;
    /** Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
    returned_at?: string | null;
  }) => Promise<SignalReturnReportResponse>;

  /**
   * When an Item is not initialized with `signal`, call `/signal/prepare` to opt-in that Item to the data collection process used to develop a Signal Transaction Score. This should be done on Items where `signal` was added in the `additional_consented_products` array but not in the `products`, `optional_products`, or `required_if_supported_products` array. If `/signal/prepare` is skipped on an Item that is not initialized with `signal`, the initial call to `/signal/evaluate` on that Item will be less accurate, because Plaid will have access to less data for computing the Signal Transaction Score.  If your integration is purely Balance-only, this endpoint will have no effect, as Balance-only rulesets do not calculate a Signal Transaction Score.  If run on an Item that is already initialized with `signal`, this endpoint will return a 200 response and will not modify the Item.
   * @see /api/products/signal#signalprepare
   */
  signalPrepare: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    access_token: AccessToken;
  }) => Promise<SignalPrepareResponse>;

  /**
   * Create an e-wallet. The response is the newly created e-wallet object.
   * @see /api/products/virtual-accounts/#walletcreate
   */
  walletCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    iso_currency_code: WalletIsoCurrencyCode;
  }) => Promise<WalletCreateResponse>;

  /**
   * Fetch an e-wallet. The response includes the current balance.
   * @see /api/products/virtual-accounts/#walletget
   */
  walletGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the e-wallet */
    wallet_id: string;
  }) => Promise<WalletGetResponse>;

  /**
   * This endpoint lists all e-wallets in descending order of creation.
   * @see /api/products/virtual-accounts/#walletlist
   */
  walletList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    iso_currency_code?: WalletIsoCurrencyCode;
    /** A base64 value representing the latest e-wallet that has already been requested. Set this to `next_cursor` received from the previous `/wallet/list` request. If provided, the response will only contain e-wallets created before that e-wallet. If omitted, the response will contain e-wallets starting from the most recent, and in descending order. */
    cursor?: string;
    /** The number of e-wallets to fetch */
    count?: number;
  }) => Promise<WalletListResponse>;

  /**
   * Execute a transaction using the specified e-wallet. Specify the e-wallet to debit from, the counterparty to credit to, the idempotency key to prevent duplicate transactions, the amount and reference for the transaction. Transactions will settle in seconds to several days, depending on the underlying payment rail.
   * @see /api/products/virtual-accounts/#wallettransactionexecute
   */
  walletTransactionExecute: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    idempotency_key: WalletTransactionIdempotencyKey;
    /** The ID of the e-wallet to debit from */
    wallet_id: string;
    counterparty: WalletTransactionCounterparty;
    amount: WalletTransactionAmount;
    /** A reference for the transaction. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces. Ensure that the `reference` field is unique for each transaction. */
    reference: string;
    originating_fund_source?: OriginatingFundSource;
  }) => Promise<WalletTransactionExecuteResponse>;

  /**
   * Fetch a specific e-wallet transaction
   * @see /api/products/virtual-accounts/#wallettransactionget
   */
  walletTransactionGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the transaction to fetch */
    transaction_id: string;
  }) => Promise<WalletTransactionGetResponse>;

  /**
   * This endpoint lists the latest transactions of the specified e-wallet. Transactions are returned in descending order by the `created_at` time.
   * @see /api/products/virtual-accounts/#wallettransactionlist
   */
  walletTransactionList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID of the e-wallet to fetch transactions from */
    wallet_id: string;
    /** A value representing the latest transaction to be included in the response. Set this from `next_cursor` received in the previous `/wallet/transaction/list` request. If provided, the response will only contain that transaction and transactions created before it. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time. */
    cursor?: string;
    /** The number of transactions to fetch */
    count?: number;
    options?: WalletTransactionListRequestOptions;
  }) => Promise<WalletTransactionListResponse>;

  /**
   * The `/beta/transactions/v1/enhance` endpoint enriches raw transaction data provided directly by clients.  The product is currently in beta.
   */
  transactionsEnhance: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The type of account for the requested transactions (`depository` or `credit`). */
    account_type: string;
    /** An array of raw transactions to be enhanced. */
    transactions: (ClientProvidedRawTransaction)[];
  }) => Promise<TransactionsEnhanceGetResponse>;

  /**
   * The `/transactions/rules/v1/create` endpoint creates transaction categorization rules.  Rules will be applied on the Item's transactions returned in `/transactions/get` response.  The product is currently in beta. To request access, contact transactions-feedback@plaid.com.
   */
  transactionsRulesCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A unique ID representing the end user. This ID is used to associate rules with a specific user. */
    client_user_id: string;
    pfc_primary_category: PfcPrimaryCategory;
    pfc_detailed_category: PfcDetailedCategory;
    rule_details: TransactionsRuleDetails;
  }) => Promise<TransactionsRulesCreateResponse>;

  /**
   * The `/transactions/rules/v1/list` returns a list of transaction rules created for the Item associated with the access token.
   */
  transactionsRulesList: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A unique ID representing the end user whose rules should be listed. */
    client_user_id: string;
  }) => Promise<TransactionsRulesListResponse>;

  /**
   * The `/transactions/rules/v1/remove` endpoint is used to remove a transaction rule.
   */
  transactionsRulesRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A unique ID representing the end user the rule belongs to. */
    client_user_id: string;
    /** A rule's unique identifier */
    rule_id: string;
  }) => Promise<TransactionsRulesRemoveResponse>;

  /**
   * The `/beta/transactions/user_insights/v1/get` gets user insights for clients who have enriched data with `/transactions/enrich`.  The product is currently in beta.
   * @see /api/products/enrich/#userinsightsget
   */
  transactionsUserInsightsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A unique client-provided `client_user_id` to retrieve insights for. */
    client_user_id: string;
  }) => Promise<TransactionsUserInsightsGetResponse>;

  /**
   * The `/beta/ewa_report/v1/get` endpoint provides an Earned Wage Access (EWA) score that quantifies the delinquency risk associated with a given item. The score is derived from a combination of cashflow patterns and network-based behavioral features.  The response returns a list of EWA scores, where each score corresponds to a potential advance amount range. These scores estimate the likelihood of repayment for advances within that range.  Score range: 1–99  Interpretation: Higher scores indicate a greater likelihood of repayment.  This endpoint enables clients to assess repayment risk and make data-driven decisions when determining eligibility or limits for earned wage advances.
   * @see /api/products/beta/#betaewareportv1get
   */
  betaEwaReportV1Get: (input: {
    access_token: AccessToken;
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<BetaEwaReportV1GetResponse>;

  /**
   * Search for an issue associated with one of the following identifiers:  `item_id`, `link_session_id` or Link session `request_id`. This endpoint returns a list of `Issue` objects, with an empty list indicating that no issues are associated with the provided identifier. At least one of the identifiers must be provided to perform the search.
   * @see /api/products/issues#issuessearch
   */
  issuesSearch: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A unique identifier for the Plaid Item. */
    item_id?: string;
    /** A unique identifier for the Link session. */
    link_session_id?: string;
    /** The `request_id` for the Link session that might have had an institution connection issue. */
    link_session_request_id?: string;
  }) => Promise<IssuesSearchResponse>;

  /**
   * Retrieve detailed information about a specific `Issue`. This endpoint returns a single `Issue` object.
   * @see /api/products/issues/#issuesget
   */
  issuesGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The unique identifier of the issue to retrieve. */
    issue_id: string;
  }) => Promise<IssuesGetResponse>;

  /**
   * Allows a user to subscribe to updates on a specific `Issue` using a POST method. Subscribers will receive webhook notifications when the issue status changes, particularly when resolved.
   * @see /api/products/issues/#issuessubscribe
   */
  issuesSubscribe: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The unique identifier of the issue to subscribe to. */
    issue_id: string;
    /** The webhook URL where notifications should be sent when the issue status changes. */
    webhook: string;
  }) => Promise<IssuesSubscribeResponse>;

  /**
   * Use `/payment_profile/create` endpoint to create a new payment profile. To initiate the account linking experience, call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field. You can then use the `payment_profile_token` when creating transfers using `/transfer/authorization/create` and `/transfer/create`.
   * @see /api/products/transfer/#payment_profilecreate
   */
  paymentProfileCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
  }) => Promise<PaymentProfileCreateResponse>;

  /**
   * Use `/payment_profile/get` endpoint to get the status of a given Payment Profile.
   * @see /api/products/transfer/#payment_profileget
   */
  paymentProfileGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    payment_profile_token: PaymentProfileToken;
  }) => Promise<PaymentProfileGetResponse>;

  /**
   * Use the `/payment_profile/remove` endpoint to remove a given Payment Profile. Once it’s removed, it can no longer be used to create transfers.
   * @see /api/products/transfer/#payment_profileremove
   */
  paymentProfileRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    payment_profile_token: PaymentProfileToken;
  }) => Promise<PaymentProfileRemoveResponse>;

  /**
   * The `/partner/customer/create` endpoint is used by reseller partners to create end customers. To create end customers, it should be called in the Production environment only, even when creating Sandbox API keys. If called in the Sandbox environment, it will return a sample response, but no customer will be created and the API keys will not be valid.
   * @see /api/partner/#partnercustomercreate
   */
  partnerCustomerCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The company name of the end customer being created. This will be used to display the end customer in the Plaid Dashboard. It will not be shown to end users. */
    company_name: string;
    /** Denotes whether or not the partner has completed attestation of diligence for the end customer to be created. */
    is_diligence_attested: boolean;
    /** The products to be enabled for the end customer. If empty or `null`, this field will default to the products enabled for the reseller at the time this endpoint is called. */
    products?: (Products)[];
    /** If `true`, the end customer's default Link customization will be set to match the partner's. You can always change the end customer's Link customization in the Plaid Dashboard. See the [Link Customization docs](https://plaid.com/docs/link/customization/) for more information. If you require the ability to programmatically create end customers using multiple different Link customization profiles, contact your Plaid Account Manager for assistance.  Important: Data Transparency Messaging (DTM) use cases will not be copied to the end customer's Link customization unless the **Publish changes** button is clicked after the use cases are applied. Link will not work in Production unless the end customer's DTM use cases are configured. For more details, see [Data Transparency Messaging](https://plaid.com/docs/link/data-transparency-messaging-migration-guide/). */
    create_link_customization?: boolean;
    /** Base64-encoded representation of the end customer's logo. Must be a PNG of size 1024x1024 under 4MB. The logo will be shared with financial institutions and shown to the end user during Link flows. A logo is required if `create_link_customization` is `true`. If `create_link_customization` is `false` and the logo is omitted, the partner's logo will be used if one exists, otherwise a stock logo will be used. */
    logo?: string;
    /** The end customer's legal name. This will be shared with financial institutions as part of the OAuth registration process. It will not be shown to end users. */
    legal_entity_name: string;
    /** The end customer's website. */
    website: string;
    /** The name of the end customer's application. This will be shown to end users when they go through the Plaid Link flow. The application name must be unique and cannot match the name of another application already registered with Plaid. */
    application_name: string;
    technical_contact?: PartnerEndCustomerTechnicalContact;
    billing_contact?: PartnerEndCustomerBillingContact;
    customer_support_info?: PartnerEndCustomerCustomerSupportInfo;
    address: PartnerEndCustomerAddress;
    /** Denotes whether the partner has forwarded the Plaid bank addendum to the end customer. */
    is_bank_addendum_completed: boolean;
    assets_under_management?: PartnerEndCustomerAssetsUnderManagement;
    /** A list of URIs indicating the destination(s) where a user can be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or another app. URIs should not contain any query parameters. When used in Production, URIs must use https. To modify redirect URIs for an end customer after creating them, go to the end customer's [API page](https://dashboard.plaid.com/team/api) in the Dashboard. */
    redirect_uris?: (string)[];
    /** The unique identifier assigned to a financial institution by regulatory authorities, if applicable. For banks, this is the FDIC Certificate Number. For credit unions, this is the Credit Union Charter Number. */
    registration_number?: string;
  }) => Promise<PartnerCustomerCreateResponse>;

  /**
   * The `/partner/customer/get` endpoint is used by reseller partners to retrieve data about a single end customer.
   * @see /api/partner/#partnercustomerget
   */
  partnerCustomerGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    end_customer_client_id: string;
  }) => Promise<PartnerCustomerGetResponse>;

  /**
   * The `/partner/customer/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.
   * @see /api/partner/#partnercustomerenable
   */
  partnerCustomerEnable: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    end_customer_client_id: string;
  }) => Promise<PartnerCustomerEnableResponse>;

  /**
   * The `/partner/customer/remove` endpoint is used by reseller partners to remove an end customer. Removing an end customer will remove it from view in the Plaid Dashboard and deactivate its API keys. This endpoint can only be used to remove an end customer that has not yet been enabled in full Production.
   * @see /api/partner/#partnercustomerremove
   */
  partnerCustomerRemove: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The `client_id` of the end customer to be removed. */
    end_customer_client_id: string;
  }) => Promise<PartnerCustomerRemoveResponse>;

  /**
   * The `/partner/customer/oauth_institutions/get` endpoint is used by reseller partners to retrieve OAuth-institution registration information about a single end customer. To learn how to set up a webhook to listen to status update events, visit the [reseller documentation](https://plaid.com/docs/account/resellers/#enabling-end-customers).
   * @see /api/partner/#partnercustomeroauth_institutionsget
   */
  partnerCustomerOauthInstitutionsGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    end_customer_client_id: string;
  }) => Promise<PartnerCustomerOAuthInstitutionsGetResponse>;

  /**
   * The `/beta/partner/customer/v1/create` endpoint creates a new end customer record. You can provide as much information as you have available. If any required information is missing for the products you intend to use, it will be listed in the `requirements_due` field of the response.
   * @see /api/partner/#partnercustomercreate
   */
  betaPartnerCustomerV1Create: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The company name of the end customer being created. This will be used to display the end customer in the Plaid Dashboard. It will not be shown to end users. */
    company_name: string;
    /** Denotes whether or not the partner has completed attestation of diligence for the end customer to be created. */
    is_diligence_attested?: boolean;
    /** The products to be enabled for the end customer. If empty or `null`, this field will default to the products enabled for the reseller at the time this endpoint is called. */
    products?: (Products)[];
    /** If `true`, the end customer's default Link customization will be set to match the partner's. You can always change the end customer's Link customization in the Plaid Dashboard. See the [Link Customization docs](https://plaid.com/docs/link/customization/) for more information. If you require the ability to programmatically create end customers using multiple different Link customization profiles, contact your Plaid Account Manager for assistance.  Important: Data Transparency Messaging (DTM) use cases will not be copied to the end customer's Link customization unless the **Publish changes** button is clicked after the use cases are applied. Link will not work in Production unless the end customer's DTM use cases are configured. For more details, see [Data Transparency Messaging](https://plaid.com/docs/link/data-transparency-messaging-migration-guide/). */
    create_link_customization?: boolean;
    /** Base64-encoded representation of the end customer's logo. Must be a PNG of size 1024x1024 under 4MB. The logo will be shared with financial institutions and shown to the end user during Link flows. A logo is required if `create_link_customization` is `true`. If `create_link_customization` is `false` and the logo is omitted, the partner's logo will be used if one exists, otherwise a stock logo will be used. */
    logo?: string;
    /** The end customer's legal name. This will be shared with financial institutions as part of the OAuth registration process. It will not be shown to end users. */
    legal_entity_name?: string;
    /** The end customer's website. */
    website: string;
    /** The name of the end customer's application. This will be shown to end users when they go through the Plaid Link flow. The application name must be unique and cannot match the name of another application already registered with Plaid. */
    application_name: string;
    technical_contact?: PartnerEndCustomerTechnicalContact;
    billing_contact?: PartnerEndCustomerBillingContact;
    customer_support_info: PartnerEndCustomerCustomerSupportInfo;
    address: PartnerEndCustomerAddress;
    /** A list of URIs indicating the destination(s) where a user can be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or another app. URIs should not contain any query parameters. When used in Production, URIs must use https. To modify redirect URIs for an end customer after creating them, go to the end customer's [API page](https://dashboard.plaid.com/team/api) in the Dashboard. */
    redirect_uris?: (string)[];
    bank_addendum_acceptance?: PartnerEndCustomerBankAddendumAcceptance;
    questionnaires?: PartnerEndCustomerQuestionnaires;
  }) => Promise<BetaPartnerCustomerV1CreateResponse>;

  /**
   * The `/beta/partner/customer/v1/get` endpoint is used by reseller partners to retrieve data about a single end customer.
   * @see /api/partner/#partnercustomerget
   */
  betaPartnerCustomerV1Get: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    end_customer_client_id: string;
  }) => Promise<BetaPartnerCustomerV1GetResponse>;

  /**
   * The `/beta/partner/customer/v1/update` endpoint updates an existing end customer record.
   * @see /api/partner/#partnercustomercreate
   */
  betaPartnerCustomerV1Update: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    end_customer_client_id: string;
    legal_entity_name?: string;
    redirect_uris?: (string)[];
    bank_addendum_acceptance?: PartnerEndCustomerBankAddendumAcceptance;
    questionnaires?: PartnerEndCustomerQuestionnaires;
    [key: string]: unknown;
  }) => Promise<BetaPartnerCustomerV1UpdateResponse>;

  /**
   * The `/beta/partner/customer/v1/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.
   * @see /api/partner/#partnercustomerenable
   */
  betaPartnerCustomerV1Enable: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    end_customer_client_id: string;
    products?: (Products)[];
    [key: string]: unknown;
  }) => Promise<BetaPartnerCustomerV1EnableResponse>;

  /**
   * Use the `/link_delivery/create` endpoint to create a Hosted Link session.
   * @see /assets/waitlist/hosted-link/
   */
  linkDeliveryCreate: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A `link_token` from a previous invocation of `/link/token/create`. */
    link_token: string;
    options?: LinkDeliveryOptions;
  }) => Promise<LinkDeliveryCreateResponse>;

  /**
   * Use the `/link_delivery/get` endpoint to get the status of a Hosted Link session.
   * @see /assets/waitlist/hosted-link/
   */
  linkDeliveryGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** The ID for the Hosted Link session from a previous invocation of `/link_delivery/create`. */
    link_delivery_session_id: string;
  }) => Promise<LinkDeliveryGetResponse>;

  /**
   * A generic webhook receiver endpoint for FDX Event Notifications
   * @see /api/fdx/notifications/#post
   */
  fdxNotifications: (input: {
    /** Id of notification */
    notificationId: string;
    type: FdxNotificationType;
    /** An optional initiator-defined event subtype code or description if the event type needs to be further categorized or described. */
    subtype?: string;
    sentOn: FdxTimestamp;
    category: FdxNotificationCategory;
    severity?: FdxNotificationSeverity;
    priority?: FdxNotificationPriority;
    publisher?: FdxParty;
    subscriber?: FdxParty;
    notificationPayload: FdxNotificationPayload;
    url?: FdxHateoasLink;
  }) => Promise<undefined>;

  /**
   * Returns a list of Recipients
   */
  getRecipients: () => Promise<GetRecipientsResponse>;

  /**
   * Get a specific recipient
   */
  getRecipient: (input: {
    /** Recipient Identifier. Uniquely identifies the recipient */
    recipientId: string;
    /** The value that is passed into the OAuth URI 'state' query parameter. */
    "OAUTH-STATE-ID"?: string;
  }, options?: { headers?: { "OAUTH-STATE-ID"?: string } }) => Promise<GetRecipientResponse>;

  /**
   * This endpoint allows you to retrieve the Network Insights from a list of `access_tokens`.
   * @see /api/network_insights/report/#get
   */
  networkInsightsReportGet: (input: {
    client_id?: ApiClientId;
    secret?: ApiSecret;
    /** A list of access tokens that the Network Insights will be requested for. These correspond to previous Items a user has connected. */
    access_tokens: (AccessToken)[];
  }) => Promise<NetworkInsightsReportGetResponse>;
};

export * from "./schemas.js";
