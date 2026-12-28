import type { Classroom, ClassroomAcceptedAssignment, ClassroomAssignment, ClassroomAssignmentGrade, SimpleClassroom, SimpleClassroomAssignment } from "./schemas.js";

export type ClassroomOperations = {
  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed on August 28, 2026. > For more information, see the [GitHub Classroom sunset notice](https://gh.io/classroom-sunset).  Gets a GitHub Classroom assignment. Assignment will only be returned if the current user is an administrator of the GitHub Classroom for the assignment.
   * @see https://docs.github.com/rest/classroom/classroom#closing-down---get-an-assignment
   */
  getAnAssignment: (input: {
    /** The unique identifier of the classroom assignment. */
    assignment_id: number;
  }) => Promise<ClassroomAssignment>;

  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed on August 28, 2026. > For more information, see the [GitHub Classroom sunset notice](https://gh.io/classroom-sunset).  Lists any assignment repositories that have been created by students accepting a GitHub Classroom assignment. Accepted assignments will only be returned if the current user is an administrator of the GitHub Classroom for the assignment.
   * @see https://docs.github.com/rest/classroom/classroom#closing-down---list-accepted-assignments-for-an-assignment
   */
  listAcceptedAssignmentsForAnAssignment: (input: {
    /** The unique identifier of the classroom assignment. */
    assignment_id: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
  }) => Promise<(ClassroomAcceptedAssignment)[]>;

  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed on August 28, 2026. > For more information, see the [GitHub Classroom sunset notice](https://gh.io/classroom-sunset).  Gets grades for a GitHub Classroom assignment. Grades will only be returned if the current user is an administrator of the GitHub Classroom for the assignment.
   * @see https://docs.github.com/rest/classroom/classroom#closing-down---get-assignment-grades
   */
  getAssignmentGrades: (input: {
    /** The unique identifier of the classroom assignment. */
    assignment_id: number;
  }) => Promise<(ClassroomAssignmentGrade)[]>;

  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed on August 28, 2026. > For more information, see the [GitHub Classroom sunset notice](https://gh.io/classroom-sunset).  Lists GitHub Classroom classrooms for the current user. Classrooms will only be returned if the current user is an administrator of one or more GitHub Classrooms.
   * @see https://docs.github.com/rest/classroom/classroom#closing-down---list-classrooms
   */
  listClassrooms: (input: {
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
  }) => Promise<(SimpleClassroom)[]>;

  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed on August 28, 2026. > For more information, see the [GitHub Classroom sunset notice](https://gh.io/classroom-sunset).  Gets a GitHub Classroom classroom for the current user. Classroom will only be returned if the current user is an administrator of the GitHub Classroom.
   * @see https://docs.github.com/rest/classroom/classroom#closing-down---get-a-classroom
   */
  getAClassroom: (input: {
    /** The unique identifier of the classroom. */
    classroom_id: number;
  }) => Promise<Classroom>;

  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed on August 28, 2026. > For more information, see the [GitHub Classroom sunset notice](https://gh.io/classroom-sunset).  Lists GitHub Classroom assignments for a classroom. Assignments will only be returned if the current user is an administrator of the GitHub Classroom.
   * @see https://docs.github.com/rest/classroom/classroom#closing-down---list-assignments-for-a-classroom
   */
  listAssignmentsForAClassroom: (input: {
    /** The unique identifier of the classroom. */
    classroom_id: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
  }) => Promise<(SimpleClassroomAssignment)[]>;
};
