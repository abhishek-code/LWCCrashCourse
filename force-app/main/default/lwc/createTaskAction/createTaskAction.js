import { LightningElement } from 'lwc';

import { CloseActionScreenEvent } from 'lightning/actions';


export default class CreateTaskAction extends LightningElement {
    isAction=true;


    handleClick(){
        console.log("Parent/createTaskAction handleClick.");
        this.refs.createToDo.handleClickParent();
        
    }

    closeAction(){ 
    console.log("Parent/createTaskAction CloseAction.");
    this.dispatchEvent(new CloseActionScreenEvent()); 

}


}