import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from '../nav/nav';
import { Mainbody } from '../mainbody/mainbody';
import { Footer } from '../footer/footer';

@Component({
  imports: [RouterOutlet, Nav, Mainbody, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('word-counter');
}
