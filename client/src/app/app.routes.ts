import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { EquiposComponent } from './pages/equipos/equipos.component';
import { ResultadosComponent } from './pages/resultados/resultados.component';
import { ClasificacionesComponent } from './pages/clasificaciones/clasificaciones.component';
import { JugadoresComponent } from './pages/jugadores/jugadores.component';
import { ArbitrosComponent } from './pages/arbitros/arbitros.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { LegalComponent } from './pages/legal/legal.component';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { IndexAdministradorComponent } from './pages/index-administrador/index-administrador.component';
import { IndexUsuarioComponent } from './pages/index-usuario/index-usuario.component';
import { IndexCapitanComponent } from './pages/index-capitan/index-capitan.component';
import { IndexArbitroComponent } from './pages/index-arbitro/index-arbitro.component';
import { rolGuard } from './guards/rol.guard';

//Definimos todas las rutas de navegación de la aplicación
export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'equipos', component: EquiposComponent },
  { path: 'resultados', component: ResultadosComponent },
  { path: 'clasificaciones', component: ClasificacionesComponent },
  { path: 'jugadores', component: JugadoresComponent },
  { path: 'arbitros', component: ArbitrosComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'legal', component: LegalComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  //Páginas por rol: el guard solo deja pasar si el usuario tiene ese rol
  /*{ path: 'administrador', component: IndexAdministradorComponent, canActivate: [rolGuard], data: { rol: 'admin' } },
  { path: 'usuario', component: IndexUsuarioComponent, canActivate: [rolGuard], data: { rol: 'normal' } },
  { path: 'capitan', component: IndexCapitanComponent, canActivate: [rolGuard], data: { rol: 'capitan' } },
  { path: 'arbitro', component: IndexArbitroComponent, canActivate: [rolGuard], data: { rol: 'arbitro' } },*/
   //Si se introduce una ruta que no existe, redirige al inicio.
  { path: '**', redirectTo: '' }
];