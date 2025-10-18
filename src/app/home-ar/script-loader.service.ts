// script-loader.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScriptLoaderService {
  private scripts: { [key: string]: boolean } = {};

  loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.scripts[src]) {
        resolve(); // Script is already loaded
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.async = true;

      script.onload = () => {
        this.scripts[src] = true; // Mark script as loaded
        resolve();
      };

      script.onerror = () => {
        reject(`Could not load script ${src}`);
      };

      document.body.appendChild(script);
    });
  }

  public loadScripts(): void {

    this.loadScript('../../../node_modules/angular/angular.min.js')
      .then(() => {
        console.log('Script loaded successfully');
        // Call any function from the loaded script if necessary
      })
      .catch((error: any) => {
        console.error(error);
      });

      this.loadScript('../../custom.js')
      .then(() => {
        console.log('Script loaded successfully');
        // Call any function from the loaded script if necessary
      })
      .catch((error: any) => {
        console.error(error);
      });
      
    this.loadScript('../../app.js')
      .then(() => {
        console.log('Script loaded successfully');
        // Call any function from the loaded script if necessary
      })
      .catch((error: any) => {
        console.error(error);
      });
  }
  

}