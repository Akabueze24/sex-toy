import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home/home.component';
import { HeaderComponent } from './shared/header/header.component';
import { ProductsComponent } from './products/products.component';
import { ProductListComponent } from './product-list/product-list.component';
import { CartComponent } from './pages/cart/cart/cart.component';
import { CheckuotComponent } from './pages/checkout/checkuot/checkuot.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './pages/login/login/login.component';
import { MyAccountComponent } from './my-account/my-account.component';
import { FooterComponent } from './shared/footer/footer.component';
import { HttpClientModule} from '@angular/common/http';
import { SexToysComponent } from './pages/toys/sex-toys/sex-toys.component';
import { ForHERComponent } from './pages/for-her/for-her/for-her.component';
import { ForHimComponent } from './pages/for-him/for-him/for-him.component';
import { ForCouplesComponent } from './pages/for-couples/for-couples.component';
import { VibratorsComponent } from './pages/vibrators/vibrators/vibrators.component';
import { DildosComponent } from './pages/dildos/dildos/dildos.component';
import { LingerieComponent } from './pages/lingerie/lingerie/lingerie.component';
import { BondageComponent } from './pages/bondage/bondage/bondage.component';
import { LubeAndWellnessComponent } from './pages/lube-and-wellness/lube-and-wellness/lube-and-wellness.component';
import { DealsComponent } from './pages/deals/deals/deals.component';
import { BestSellersComponent } from './pages/best-sellers/best-sellers/best-sellers.component';
import { AdviceComponent } from './pages/advice/advice/advice.component';
import { AllToysComponent } from './pages/for-her/for-her/all-toys/all-toys.component';
import { ClitoralSuctionComponent } from './pages/for-her/for-her/clitoral-suction/clitoral-suction.component';
import { WomanizerComponent } from './pages/for-her/for-her/womanizer/womanizer.component';
import { ClitoralVibratorsComponent } from './pages/for-her/for-her/clitoral-vibrators/clitoral-vibrators.component';
import { GSpotVibratorsComponent } from './pages/for-her/for-her/g-spot-vibrators/g-spot-vibrators.component';
import { RabbitVibratorsComponent } from './pages/for-her/for-her/rabbit-vibrators/rabbit-vibrators.component';
import { BulletVibratorsComponent } from './pages/for-her/for-her/bullet-vibrators/bullet-vibrators.component';
import { ButtPLugsComponent } from './pages/for-her/for-her/butt-plugs/butt-plugs.component';
import { LoveEggAndJiggleBallsComponent } from './pages/for-her/for-her/love-egg-and-jiggle-balls/love-egg-and-jiggle-balls.component';
import { NippleClitoralToysComponent } from './pages/for-her/for-her/nipple-clitoral-toys/nipple-clitoral-toys.component';
import { OrgasmEnhancersComponent } from './pages/for-her/for-her/orgasm-enhancers/orgasm-enhancers.component';
import { FleshLightComponent } from './pages/for-him//for-him/flesh-light/flesh-light.component';
import { ProstrateMassagerComponent } from './/pages/for-him/for-him/prostrate-massager/prostrate-massager.component';
import { CockRingComponent } from './pages/for-him/for-him/cock-ring/cock-ring.component';
import { RealisticMaleToysComponent } from './/pages/for-him/for-him/realistic-male-toys/realistic-male-toys.component';
import { PenisExtenderAndSleevesComponent } from './pages/for-him//for-him/penis-extender-and-sleeves/penis-extender-and-sleeves.component';
import { BlowJobToysComponent } from './pages/for-him/for-him/blow-job-toys/blow-job-toys.component';
import { PenisPlugsComponent } from './pages/for-him/for-him/penis-plugs/penis-plugs.component';
import { DelaySprayComponent } from './pages/for-him/for-him/delay-spray/delay-spray.component';
import { LingerieForHimComponent } from './pages/for-him/for-him/lingerie-for-him/lingerie-for-him.component';
import { AdviceGuidesComponent } from './pages/for-him/for-him/advice-guides/advice-guides.component';
import { AdviceGuideComponent } from './pages/for-her/for-her/advice-guide/advice-guide.component';
import { AllToysForCouplesComponent } from './pages/for-couples/all-toys-for-couples/all-toys-for-couples.component';
import { CouplesVibratorComponent } from './pages/for-couples/couples-vibrator/couples-vibrator.component';
import { AppAndRemoteToyComponent } from './pages/for-couples/app-and-remote-toy/app-and-remote-toy.component';
import { WeVibeComponent } from './pages/for-couples/we-vibe/we-vibe.component';
import { StrapOnComponent } from './pages/for-couples/strap-on/strap-on.component';
import { FunAndForeplayComponent } from './pages/for-couples/fun-and-foreplay/fun-and-foreplay.component';
import { MassageWandComponent } from './pages/for-couples/massage-wand/massage-wand.component';
import { OralSexToyComponent } from './pages/for-couples/oral-sex-toy/oral-sex-toy.component';
import { RingAndSleevesComponent } from './pages/for-couples/ring-and-sleeves/ring-and-sleeves.component';
import { AdviceGuideForCouplesComponent } from './pages/for-couples/advice-guide-for-couples/advice-guide-for-couples.component';
import { AllVibratorsComponent } from './pages/vibrators/vibrators/all-vibrators/all-vibrators.component';
import { RealisticDildosComponent } from './pages/dildos/realistic-dildos/realistic-dildos.component';
import { NonRealisticDildosComponent } from './pages/dildos/non-realistic-dildos/non-realistic-dildos.component';
import { AnalDildosComponent } from './pages/dildos/anal-dildos/anal-dildos.component';
import { LargeDildosComponent } from './pages/dildos/large-dildos/large-dildos.component';
import { StrapOnDildosComponent } from './pages/dildos/strap-on-dildos/strap-on-dildos.component';
import { VibratingDildosComponent } from './pages/dildos/vibrating-dildos/vibrating-dildos.component';
import { SuctionCupDildosComponent } from './pages/dildos/suction-cup-dildos/suction-cup-dildos.component';
import { GlassDildosComponent } from './pages/dildos/glass-dildos/glass-dildos.component';
import { EjaculatingDildosComponent } from './pages/dildos/ejaculating-dildos/ejaculating-dildos.component';
import { FantasyDildosComponent } from './pages/dildos/fantasy-dildos/fantasy-dildos.component';
import { CurvedDildosComponent } from './pages/dildos/curved-dildos/curved-dildos.component';
import { NewDildosComponent } from './pages/dildos/new-dildos/new-dildos.component';
import { PlusSizeLingerieComponent } from './pages/lingerie/plus-size-lingerie/plus-size-lingerie.component';
import { CostumesComponent } from './pages/lingerie/costumes/costumes.component';
import { FetishClothingComponent } from './pages/lingerie/fetish-clothing/fetish-clothing.component';
import { CrotchlessComponent } from './pages/lingerie/crotchless/crotchless.component';
import { WetLookLingerieComponent } from './pages/lingerie/wet-look-lingerie/wet-look-lingerie.component';
import { LengerieDealsComponent } from './pages/lingerie/lengerie-deals/lengerie-deals.component';
import { NewLingerieComponent } from './pages/lingerie/new-lingerie/new-lingerie.component';
import { AdviceGuideForLingerieComponent } from './pages/lingerie/advice-guide-for-lingerie/advice-guide-for-lingerie.component';
import { DashboardComponent } from './pages/registration/registration/dashboard/dashboard.component';
import { RegistrationComponent } from './pages/registration/registration/registration.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    ProductsComponent,
    ProductListComponent,
    CartComponent,
    CheckuotComponent,
    ContactComponent,
    LoginComponent,
    MyAccountComponent,
    FooterComponent,
    SexToysComponent,
    ForHERComponent,
    ForHimComponent,
    ForCouplesComponent,
    VibratorsComponent,
    DildosComponent,
    LingerieComponent,
    BondageComponent,
    LubeAndWellnessComponent,
    DealsComponent,
    BestSellersComponent,
    AdviceComponent,
    AllToysComponent,
    ClitoralSuctionComponent,
    WomanizerComponent,
    ClitoralVibratorsComponent,
    GSpotVibratorsComponent,
    RabbitVibratorsComponent,
    BulletVibratorsComponent,
    ButtPLugsComponent,
    LoveEggAndJiggleBallsComponent,
    NippleClitoralToysComponent,
    OrgasmEnhancersComponent,
    FleshLightComponent,
    ProstrateMassagerComponent,
    CockRingComponent,
    RealisticMaleToysComponent,
    PenisExtenderAndSleevesComponent,
    BlowJobToysComponent,
    PenisPlugsComponent,
    DelaySprayComponent,
    LingerieForHimComponent,
    AdviceGuidesComponent,
    AdviceGuideComponent,
    AllToysForCouplesComponent,
    CouplesVibratorComponent,
    AppAndRemoteToyComponent,
    WeVibeComponent,
    StrapOnComponent,
    FunAndForeplayComponent,
    MassageWandComponent,
    OralSexToyComponent,
    RingAndSleevesComponent,
    AdviceGuideForCouplesComponent,
    AllVibratorsComponent,
    RealisticDildosComponent,
    NonRealisticDildosComponent,
    AnalDildosComponent,
    LargeDildosComponent,
    StrapOnDildosComponent,
    VibratingDildosComponent,
    SuctionCupDildosComponent,
    GlassDildosComponent,
    EjaculatingDildosComponent,
    FantasyDildosComponent,
    CurvedDildosComponent,
    NewDildosComponent,
    PlusSizeLingerieComponent,
    CostumesComponent,
    FetishClothingComponent,
    CrotchlessComponent,
    WetLookLingerieComponent,
    LengerieDealsComponent,
    NewLingerieComponent,
    AdviceGuideForLingerieComponent,
    DashboardComponent,
    RegistrationComponent,
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]

})
export class AppModule { }
