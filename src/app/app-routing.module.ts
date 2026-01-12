import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home/home.component';
import { CartComponent } from './pages/cart/cart/cart.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './pages/login/login/login.component';
import { ProductsComponent } from './products/products.component';
import { ProductListComponent } from './product-list/product-list.component';
import { CheckuotComponent } from './pages/checkout/checkuot/checkuot.component';
import { MyAccountComponent } from './my-account/my-account.component';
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
import { RegistrationComponent } from './pages/registration/registration/registration.component';
import { DashboardComponent } from './pages/registration/registration/dashboard/dashboard.component';
const routes: Routes = [
  {path:'', component:HomeComponent},
  {path:'home', component:HomeComponent},
  {path:'cart', component:CartComponent},
  {path:'contact', component:ContactComponent},
  {path:'login', component:LoginComponent},
  {path:'products', component:ProductsComponent},
  {path:'productList', component:ProductListComponent},
  {path:'checkuot', component:CheckuotComponent},
  {path:'myAccount', component:MyAccountComponent},
  {path: 'registration', component:RegistrationComponent},
  {path: 'handcuff', component: DashboardComponent},
  {path:'forHer', component:ForHERComponent},
  {path:'allToys', component:AllToysComponent},
  {path: 'bulletVibrators', component: BulletVibratorsComponent},
  {path: 'buttPlugs', component: ButtPLugsComponent},
  {path: 'clitoralSuction', component: ClitoralSuctionComponent},
  {path: 'clitoralVibrators', component: ClitoralVibratorsComponent},
  {path:'dildos', component: DildosComponent},
  {path: 'gSpotVibrators', component: GSpotVibratorsComponent},
  {path: 'lingerie', component: LingerieComponent},
  {path: 'loveEgg', component: LoveEggAndJiggleBallsComponent},
  {path: 'nippleClitoralToys', component: NippleClitoralToysComponent},
  {path: 'orgasmEnhancer', component: OrgasmEnhancersComponent},
  {path: 'rabbitVibrators', component: RabbitVibratorsComponent},
  {path: 'vibrators', component: VibratorsComponent},
  {path: 'womanizer', component: WomanizerComponent},
  {path: 'allToysForHim', component: AllToysComponent},
  {path: 'blowJobToys', component: BlowJobToysComponent},
  {path: 'cockRing', component: CockRingComponent},
  {path: 'delaySpray', component: DelaySprayComponent},
  {path: 'fleshLight', component: FleshLightComponent},
  {path: 'lingerieForHim', component: LingerieForHimComponent},
  {path: 'penisExtenderAndSleeves', component: PenisExtenderAndSleevesComponent},
  {path: 'penisPump', component: PenisPlugsComponent},
  {path: 'prostrateMassager', component: ProstrateMassagerComponent},
  {path: 'realisticMaleToys', component: RealisticMaleToysComponent},
  {path: 'forHim', component: ForHimComponent},
  {path: 'allToysForCouples', component: AllToysForCouplesComponent},
  {path: 'appAndRemoteToys', component: AppAndRemoteToyComponent},
  {path: 'couplesVibrator', component: CouplesVibratorComponent},
  {path: 'funAndForeplay', component: FunAndForeplayComponent},
  {path: 'massageWand', component: MassageWandComponent},
  {path: 'oralSexToy', component: OralSexToyComponent},
  {path: 'ringAndSleeves', component: RingAndSleevesComponent},
  {path: 'strapOn', component: StrapOnComponent},
  {path: 'weVibe', component: WeVibeComponent},
  {path: 'adviceGuideForCouples', component: AdviceGuideForCouplesComponent},
  {path: 'allVibrators', component: AllVibratorsComponent},
  {path: 'realisticDildos', component: RealisticDildosComponent},
  {path: 'nonRealisticDildos', component: NonRealisticDildosComponent},
  {path: 'analDildos', component: AnalDildosComponent},
  {path: 'largeDildos', component: LargeDildosComponent},
  {path: 'strapOnDildos', component: StrapOnComponent},
  {path: 'vibratingDildos', component: VibratingDildosComponent},
  {path: 'suctionCupDildos', component: SuctionCupDildosComponent},
  {path: 'glassDildos', component: GlassDildosComponent},
  {path: 'ejaculatingDildos', component: EjaculatingDildosComponent},
  {path: 'fantasyDildos', component: FantasyDildosComponent},
  {path: 'curvedDildos', component: CurvedDildosComponent},
  {path: 'newDildos', component: NewDildosComponent},

  {path: 'lingerie', component: LingerieComponent},
  {path: 'plusSizeLingerie', component: PlusSizeLingerieComponent},
  {path: 'costumes', component: CostumesComponent},
  {path: 'fetishClothing', component: FetishClothingComponent},
  {path: 'crotchless', component: CrotchlessComponent},
  {path: 'wetLookLingerie', component: WetLookLingerieComponent},
  {path: 'lingerieDeals', component: LengerieDealsComponent},
  {path: 'newLingerie', component: NewLingerieComponent},
  {path: 'adviceGuideForLingerie', component: AdviceGuideForLingerieComponent},
  {path: 'lubeAndWellness', component: LubeAndWellnessComponent}
  
 
  


  
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
