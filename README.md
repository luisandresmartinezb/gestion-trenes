Enunciado:

Proyecto: Gestión de Trenes
Una aplicación para gestionar trenes y sus horarios. Los usuarios podrán visualizar una lista de trenes, agregar nuevos trenes, y consultar horarios. También incluye funcionalidad para filtrar por nombre del tren.

Especificaciones:
1.	DataSource:
trains = [
    {
      id: 1,
      name: 'intercity express',
      departure: new Date('2025-01-15T08:30:00'),
      destination: 'Madrid',
    },
    {
      id: 2,
      name: regional commuter,
      departure: new Date('2025-01-15T10:45:00'),
      destination: 'Barcelona',
    },
    {
      id: 3,
      name: high speed train,
      departure: new Date('2025-01-14T18:15:00'),
      destination: 'Sevilla',
    },
    {
      id: 4,
      name: 'night sleeper',
      departure: new Date('2025-01-16T23:30:00'),
      destination: 'Valencia',
    },
    {
      id: 5,
      name: freight carrier,
      departure: new Date('2025-01-15T04:00:00'),
      destination: 'Bilbao',
    },
  ];

2.	Componentes
a.	AppComponent: Punto de entrada de la aplicación
b.	TrainListComponent: Listado de trenes.
c.	TrainFormComponent: Formulario para agregar o editar un tren
d.	HeaderComponent: Encabezado con titulo
3.	Directivas
a.	Directivas Buil-in:
i.	*ngFor y *ngIf para mostrar dinámicamente los trenes
ii.	[ngClass] y [ngStyle] para personalizar estilos
b.	Directivas Atributo:
i.	HighlightDirective: Resalta trenes con horarios próximos al pasar el mouse
4.	Pipes
a.	Custom Pipes: 
i.	TrainNamePipe: para formatear nombres del tren (iniciales en mayúsculas).
ii.	TrainStatusPipe: interpreta el estado de un tren basándose en su hora de salida: “On Time” si la hora de salida está por llegar. “Departed” si la hora de salida ya pasó
b.	Buil-in Pipes: date y uppercase
5.	Formularios
a.	Formulario para agregar o editar información de trenes
6.	Eventos y Data Binding
a.	Event Binding: botones para editar y eliminar trenes
b.	Two-way Binding: Enlazar datos del formulario

****************************************************************************************

# 🚆 Gestión de Trenes - Angular

Aplicación desarrollada con Angular para gestionar trenes y horarios.

## 📌 Funcionalidades

- Visualizar listado de trenes
- Filtrar trenes por nombre
- Añadir nuevos trenes
- Editar trenes existentes
- Eliminar trenes con confirmación
- Validar campos obligatorios
- Mostrar estado del tren:
  - A tiempo
  - Salido
- Uso de pipes personalizados
- Uso de directiva personalizada con hover
- Fondo personalizado con imagen

## 🧱 Estructura del proyecto

```txt
src/
  app/
    components/
      header/
        header.ts
        header.html
        header.css
      train-list/
        train-list.ts
        train-list.html
        train-list.css
      train-form/
        train-form.ts
        train-form.html
        train-form.css

    directives/
      highlight.ts

    models/
      train.models.ts

    pipes/
      train-name.pipe.ts
      train-status.pipe.ts

    app.ts
    app.html
    app.css
    app.config.ts

  public/
    train-bg.jpg

  styles.css
  main.ts
