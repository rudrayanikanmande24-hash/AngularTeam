import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from './model/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})

export class TodolistComponent implements OnInit {
  uuid = () => {
return (
String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx')
).replace(/[xy]/g, (character) => {
const random = (Math.random() * 16) | 0;
const value = character === "x" ? random : (random & 0x3) | 0x8;
return value.toString(16);
});
}; 
  todoArray:Array<Itodo>=[{

     todoItem:'Angular',
     todoId:this.uuid()
   }]
  @ViewChild('todo') eleRef! : ElementRef 
  
  constructor(private _snackBar: MatSnackBar) { }

  

  ngOnInit(): void {
  }

  AddTodo(todoInput:HTMLInputElement){
    if(todoInput.value.length>0){
      let todoObj={
        todoItem:todoInput.value,
        todoId:this.uuid()
      }
      console.log(todoObj)

      this.todoArray.push(todoObj)
      this._snackBar.open('✅ Successfully Added', 'close', {
  duration: 3000, 
  horizontalPosition: 'center', 
  verticalPosition: 'top',     
});

      todoInput.value=''
    }
    
  }

//    Edit()
isEdit:boolean=false
onEdit(todoObj:Itodo){

this.isEdit=true

let EDIT_ID=todoObj.todoId;
localStorage.setItem('EDIT_ID',EDIT_ID)

this.eleRef.nativeElement.value = todoObj.todoItem

}

onUpdate(todo02:HTMLInputElement){
  let UPDTE_ID = localStorage.getItem('EDIT_ID')

  if(UPDTE_ID){
    let UPDTE_OBJ={
      todoItem:todo02.value,
      todoId:UPDTE_ID
    }
    console.log( UPDTE_OBJ);
    
    let index = this.todoArray.findIndex(r=>r.todoId === UPDTE_ID)
    this.todoArray[index]=UPDTE_OBJ
    this._snackBar.open('Successfully Updated', 'close', {
  duration: 3000, 
  horizontalPosition: 'center', 
  verticalPosition: 'top',     
});


 this.isEdit=false
todo02.value=''
}


}
onDel(todoId:String){
  let removeId = todoId

  console.log(removeId);
  
  let index = this.todoArray.findIndex(p=>p.todoId === removeId)
  console.log(index);

  this.todoArray.splice(index,1)
        this._snackBar.open('Successfully Deleted', 'close', {
  duration: 3000, 
  horizontalPosition: 'center', 
  verticalPosition: 'top',     
});

} 

}



























