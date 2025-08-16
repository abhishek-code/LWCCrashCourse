import { LightningElement , api} from 'lwc';
import { ShowToastEvent} from 'lightning/platformShowToastEvent';
import saveToDo from '@salesforce/apex/ToDoController.saveToDo';

export default class CreateTask extends LightningElement {
    taskTittle; dueDate;
    showDueDate=false;
    showSave=false;
    @api targetParent;

    connectedCallback(){

        console.log("targetParent->"+this.targetParent);
    }

    handleOnChange(event) {

        const fieldName = event.target.name;



        if(fieldName ==="taskTittle"){

            this.taskTittle= event.target.value;
        
            if(this.taskTittle != ""){
                this.showDueDate=true;
            }else{
                this.showDueDate=false;
            }

        }else if (fieldName ==="dueDate"){

            this.dueDate= event.target.value;
            if(this.dueDate != "" && this.targetParent != true){
                this.showSave=true;
            }else{
                this.showSave=false;
            }
            
        }

       
    }


handleClick(){
console.log("Child -> handleClick.");
saveToDo({tittle:this.taskTittle, dueDate:this.dueDate}).then(
    (result) => {

        if(result === "Success"){
            this.taskTittle="";
            this.dueDate="";
 
            const evt = new ShowToastEvent({
                tittle: 'Success',
                message: 'A new item has been added in your todo list.',
                variant: 'success'

            });
            this.dispatchEvent(evt);
            this.dispatchEvent(new CustomEvent('refreshtodo'));

            if(this.targetParent === true){
                const selectedEvent = new CustomEvent('closeaction', {
                    detail: result
                });
                console.log("selectedEvent->"+selectedEvent);
                this.dispatchEvent(selectedEvent);
            }
 
        }


    }
)
.catch( (error) =>{
    console.log("error->",error);
    const evt = new ShowToastEvent({
                tittle: 'Error',
                message: error.body.message,
                variant: 'error'

            });
            this.dispatchEvent(evt);





}
);

}

@api
handleClickParent(){
console.log("Child -> handleClickParent.");
this.handleClick();
}

}