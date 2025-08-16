public with sharing class ToDoController {


    @AuraEnabled
    public static String saveToDo(String tittle, Date dueDate) {

    try{
        ToDo__c todo = new ToDo__c();
        todo.Tittle__c = tittle;
        toDo.DueDate__c = dueDate;
        insert todo;
        return 'Success';


    }catch(Exception e){

        throw new AuraHandledException(e.getMessage());
    }


        //end of method
    }



 @AuraEnabled(cacheable=true)
    public static List<ToDo__c> getToDoList(String taskStatus) {

        return [select id, Tittle__c, DueDate__c from ToDo__c where status__c=:taskStatus ORDER BY DueDate__c];


    }


@AuraEnabled
    public static string updateToDo(Id toDoId) {
    
    try{
        ToDo__C todo = [select id, Status__c from ToDo__c where Id=:toDoId ];
        todo.status__c = 'Completed';
        update todo;
        return 'Success';
     }catch(Exception e){

        throw new AuraHandledException(e.getMessage());
    }


    }

















// end of class
}