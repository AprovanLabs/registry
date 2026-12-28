export type DeleteOperations = {
  /**
   * Delete a contact by ID. Deleted contacts can be restored within 90 days of deletion. Learn more about the [data impacted by contact deletions](https://knowledge.hubspot.com/privacy-and-consent/understand-restorable-and-permanent-contact-deletions) and how to [restore archived records](https://knowledge.hubspot.com/records/restore-deleted-records).
   */
  contactIdArchive: (input: {
    contactId: string;
  }) => Promise<undefined>;
};
