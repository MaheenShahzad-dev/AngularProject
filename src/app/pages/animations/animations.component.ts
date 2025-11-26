import { animate, animation, state, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';

@Component({
  selector: 'app-animations',
  templateUrl: './animations.component.html',
  styleUrl: './animations.component.css',
  animations:[
    trigger("fadeInOut",[
      state('visible',style({
        opacity:1 , transform:'scale(1)'
      })),
      state('hidden',style({
            opacity:0 , transform:'scale(0)'
      })),
      transition('visible <=> hidden',[
        animate('200ms ease-in-out')
      ])
    ]),
    trigger("slideInOut",[
      state('in',style({
        opacity:1 , transform:'translateX(0)'
      })),
      state('out',style({
            opacity:0 ,  transform:'translateX(-100%)'
      })),
      transition('out <=> in',[
        animate('500ms ease-in-out')
      ])
    ]),
    trigger("ListAnimation",[
      transition(":enter",[(
        style({opacity:0, transform:'translateY(-20px)'}),
        animate('500ms ease-out', style({opacity:0, transform:'transitionY(0)'}))
      )]),
      transition(":leave",[(
  
        animate('500ms ease-in', style({opacity:0, transform:'transitionY(20px)'}))
      )]),
    ])
  ]
})
export class AnimationsComponent {
  isVisible=true;
  isSlide=true;
toggle(){
  this.isVisible=!this.isVisible;
}
toggle2(){
  this.isSlide=!this.isSlide;
}
items=['item1', 'item2'];
item="";
add(){
  this.items.push("item"+(this.items.length+1))

}
}
