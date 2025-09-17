import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonNote, IonTitle, IonToolbar } from "@ionic/angular/standalone";
import { addIcons } from "ionicons";
import { logoIonic } from "ionicons/icons";

@Component({
    selector: 'app-home',
    template: `
    <ion-header>
        <ion-toolbar>
            <ion-title>My App</ion-title>
        </ion-toolbar>
    </ion-header>

    <ion-content>
        <ion-header collapse="condense">
            <ion-toolbar>
                <ion-title size="large">My App</ion-title>
            </ion-toolbar>
        </ion-header>
        <ion-list>
            <ion-item [button]="true" routerLink="/home/1">
                <ion-icon slot="start" name="logo-ionic" size="large"></ion-icon>
                <ion-label>Hello</ion-label>
                <ion-note slot="end">6</ion-note>
            </ion-item>
        </ion-list>
    </ion-content>
    `,
    imports: [IonHeader, IonToolbar, IonContent, IonTitle, IonList, IonItem, IonLabel, IonIcon, IonNote, RouterLink]
})
export class HomeComponent {
    items: any

    constructor(){
        addIcons({logoIonic})
    }
}