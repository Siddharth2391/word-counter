import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-mainbody',
  styleUrl: './mainbody.css',
  templateUrl: './mainbody.html',
})
export class Mainbody {
  new_word_text!: string;
  word_text: string = '';
  character_w: number = this.word_text.length;
  temp: string = '';

  get wordCount(): number {
    return this.word_text.trim() ? this.word_text.trim().split(/\s+/).length : 0;
  }

  get charCount(): number {
    return this.word_text.length;
  }

  get charcount_w(): number {
    return this.word_text.length - this.wordCount;
  }

  converToUpper() {
    this.temp = this.word_text;
    this.new_word_text = this.temp.toUpperCase();
  }

  converToLC() {
    this.temp = this.word_text;
    this.new_word_text = this.temp.toLowerCase();
  }

  converToTC() {
    this.temp = this.word_text;
    this.new_word_text = this.temp.toLocaleLowerCase();
  }

  copyText() {
    navigator.clipboard
      .writeText(this.new_word_text)
      .then(() => {
        alert('Text copied successfully!');
      })
      .catch(() => {
        alert('Unable to copy text!');
      });
  }

  clear() {
    this.word_text = '';
  }
}
