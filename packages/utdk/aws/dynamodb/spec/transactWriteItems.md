# transactWriteItems

<!-- id: atomic-transaction -->
Either every write in the transaction is applied or none is. This holds for a definite success or cancellation in one Region. After a timeout the outcome is unknown. See [AWS transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html).

<!-- id: retry-token -->
Set `ClientRequestToken` to make retries safe. Resending the same transaction with the same token within 10 minutes does not apply it again. See [AWS TransactWriteItems](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html).
