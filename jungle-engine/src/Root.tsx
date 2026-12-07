import {Composition, Still} from 'remotion';
import {PaperBake, GrainBake, PaperDefs} from './paper';
import {BAKED, BakeLayer} from './jungle';
import {TestScene} from './TestScene';
import {FPS, T} from './timeline';
import {Day1, Day1Thumb} from './day1/Day1';
import {Short1} from './short1/Short1';
import {Short2} from './short2/Short2';
import {AuraFarming} from './short3/AuraFarming';
import {GlueFriends} from './short4/GlueFriends';
import {LeoShort, LeoThumb} from './short6/LeoShort';
import short6 from './short6/tl.json';
import {ShadowShort, ShadowThumb} from './short7/ShadowShort';
import short7 from './short7/tl.json';
import {MakeSenseShort, MakeSenseThumb} from './short8/MakeSenseShort';
import short8 from './short8/tl.json';
import {FamilyDinner} from './family_dinner/FamilyDinner';
import {FamilyDinnerThumb} from './family_dinner/FamilyDinnerThumb';
import familyDinnerTl from './family_dinner/tl.json';
import {Feast} from './feast/Feast';
import {FeastThumb} from './feast/FeastThumb';
import feastTl from './feast/tl.json';
import {Waterfall} from './waterfall/Waterfall';
import {WaterfallThumb} from './waterfall/WaterfallThumb';
import waterfallTl from './waterfall/tl.json';
import short4 from './short4/tl.json';
import short3 from './short3/tl.json';
import {Gta, GtaThumb, BakeSky, BakeFar, BakeMid, BakeNear, BakeWarehouse, BakeMansion, BakeTreehouse} from './gta/Gta';
import gtaTl from './gta/tl.json';
import {GtaShort, shortFrames} from './gta/GtaShort';
import {PaperDefs as PD} from './paper';
import short2 from './short2/tl.json';
import {Short4} from './short4/Short4';
import {Snack, SnackThumb} from './snack/Snack';
import snackTl from './snack/tl.json';
import {Waterfall2, Waterfall2Thumb} from './waterfall2/Waterfall2';
import wf2 from './waterfall2/tl.json';
import {WifiDown, WifiThumb} from './wifi/WifiDown';
import wifiTl from './wifi/tl.json';
import {SlothBreath, SlothThumb} from './sloth/SlothBreath';
import slothTl from './sloth/tl.json';
import {TakeItSlow, SlowThumb} from './slow/TakeItSlow';
import slowTl from './slow/tl.json';
import {WfRockShort, WF_ROCK_FRAMES} from './waterfall2/WfRockShort';
import {WifiDied, WifiDiedThumb} from './wifimain/WifiDied';
import wifiMainTl from './wifimain/tl.json';
import {WifiEpisode, WifiEpisodeThumb} from './wifiep/WifiEpisode';
import {SneakEpisode, SneakEpisodeThumb} from './sneak/SneakEpisode';
import {SneakShort, SneakShortThumb} from './sneakshort/SneakShort';
import {AntEpisode, AntEpisodeThumb} from './ants/AntEpisode';
import {AntShort, AntShortThumb} from './antshort/AntShort';
import {TwoDay, TwoDayThumb} from './twoday/TwoDay';
import {TwoShort, TwoShortThumb} from './twoshort/TwoShort';
import {PhoneEpisode, PhoneEpisodeThumb} from './phone/PhoneEpisode';
import {PhoneShort, PhoneShortThumb} from './phoneshort/PhoneShort';
import {StormEpisode, StormEpisodeThumb} from './storm/StormEpisode';
import {StormShort, StormShortThumb} from './stormshort/StormShort';
import {WordEpisode, WordEpisodeThumb} from './word/WordEpisode';
import {WordShort, WordShortThumb} from './wordshort/WordShort';
import {JayaEpisode, JayaEpisodeThumb} from './jaya/JayaEpisode';
import {JayaShort, JayaShortThumb} from './jayashort/JayaShort';
import {OlympicsEpisode, OlympicsEpisodeThumb} from './olympics/OlympicsEpisode';
import {OlyShort, OlyShortThumb} from './olyshort/OlyShort';
import {JobsEpisode, JobsEpisodeThumb} from './jobs/JobsEpisode';
import {JobShort, JobShortThumb} from './jobshort/JobShort';
import {MysteryEpisode, MysteryEpisodeThumb} from './mystery/MysteryEpisode';
import {MystShort, MystShortThumb} from './mystshort/MystShort';
import {PowerEpisode, PowerEpisodeThumb} from './power/PowerEpisode';
import {PowerShort, PowerShortThumb} from './powershort/PowerShort';
import {HeroesEpisode, HeroesEpisodeThumb} from './heroes/HeroesEpisode';
import {HeroShort, HeroShortThumb} from './heroshort/HeroShort';
import {TrainingEpisode, TrainingEpisodeThumb} from './training/TrainingEpisode';
import {TrainShort, TrainShortThumb} from './trainshort/TrainShort';
import {MosquitoEpisode, MosquitoEpisodeThumb} from './mosquito/MosquitoEpisode';
import {MosqShort, MosqShortThumb} from './mosqshort/MosqShort';
import {MovieEpisode, MovieEpisodeThumb} from './movie/MovieEpisode';
import {MovieShort, MovieShortThumb} from './movieshort/MovieShort';
import {SongEpisode, SongEpisodeThumb} from './song/SongEpisode';
import {SongShort, SongShortThumb} from './songshort/SongShort';
import wifiEpTl from './wifiep/tl.json';
import {SwimRace, SwimRaceThumb} from './swim/SwimRace';
import swimTl from './swim/tl.json';
import {ZipSlowest, ZipSlowestThumb} from './slowest/ZipSlowest';
import slowestTl from './slowest/tl.json';
import {JungleWrapped, JungleWrappedThumb} from './wrapped/JungleWrapped';
import {SnoozeWrappedShort, SnoozeWrappedThumb} from './wrapped/SnoozeWrappedShort';
import {WhoTookTheSnacks, WhoTookTheSnacksThumb} from './snacks/WhoTookTheSnacks';
import {MangoDeceiveShort, MangoDeceiveThumb} from './snacks/MangoDeceiveShort';
import {FifiPreview} from './cast/FifiPreview';
import {HugoPreview} from './cast/HugoPreview';
import {HugoEpisode, HugoEpisodeThumb} from './hugo/HugoEpisode';
import {HugoShort, HugoShortThumb} from './hugoshort/HugoShort';
import {XmasEpisode, XmasEpisodeThumb} from './xmas/XmasEpisode';
import {XmasShort, XmasShortThumb} from './xmasshort/XmasShort';
import {FifiEpisode, FifiEpisodeThumb} from './fifi/FifiEpisode';
import {ShortFifi, ShortFifiThumb} from './fifi/ShortFifi';
import {SnackShort, snackShortFrames} from './snack/SnackShort';
import {Day2, Day2Thumb} from './day2/Day2';
import day2 from './day2/tl.json';
import short1 from './short1/tl.json';
import day1 from './day1/tl.json';
import {EyeTest} from './eyetest/EyeTest';
import {GestureTest} from './eyetest/GestureTest';
import {BounceTest} from './eyetest/BounceTest';
import {KitDemo} from './eyetest/KitDemo';
import {UpgradeShowcase, FrontCastSheet} from './eyetest/UpgradeShowcase';
export const Root = () => (
  <>
  <Composition id="UpgradeShowcase" component={UpgradeShowcase} durationInFrames={360} fps={30} width={1920} height={1080} />
  <Still id="FrontCastSheet" component={FrontCastSheet} width={1920} height={1080} />
  <Composition id="KitDemo" component={KitDemo} durationInFrames={270} fps={30} width={1920} height={1080} />
  <Composition id="BounceTest" component={BounceTest} durationInFrames={150} fps={30} width={1920} height={1080} />
  <Still id="GestureTest" component={GestureTest} width={2000} height={1400} />
  <Still id="EyeTest" component={EyeTest} width={2460} height={1700} />
  <Still id="PaperBake" component={PaperBake} width={1920} height={1080} />
  {BAKED.map((n) => <Still key={n} id={`Bake-${n}`} component={() => <><PaperDefs /><BakeLayer name={n} /></>} width={2400} height={1080} />)}
  <Still id="GrainBake" component={GrainBake} width={2200} height={1300} />
  <Composition id="TestScene" component={TestScene} durationInFrames={Math.round(T.end * FPS)} fps={FPS} width={1920} height={1080} />
  <Still id="Day1Thumb" component={Day1Thumb} width={1920} height={1080} />
  <Composition id="Short1" component={Short1} durationInFrames={Math.ceil(short1.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="Day2" component={Day2} durationInFrames={Math.ceil(day2.duration * FPS)} fps={FPS} width={1920} height={1080} />
  <Still id="Day2Thumb" component={Day2Thumb} width={1920} height={1080} />
  <Composition id="Short2" component={Short2} durationInFrames={Math.ceil(short2.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="Short4" component={Short4} durationInFrames={Math.ceil(short4.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="Gta" component={Gta} durationInFrames={Math.round(gtaTl.duration * FPS)} fps={FPS} width={1920} height={1080} />
  <Composition id="GtaShort1" component={GtaShort} defaultProps={{part: 1}} durationInFrames={shortFrames(1)} fps={FPS} width={1080} height={1920} />
  <Composition id="GtaShort2" component={GtaShort} defaultProps={{part: 2}} durationInFrames={shortFrames(2)} fps={FPS} width={1080} height={1920} />
  <Still id="GtaThumb" component={GtaThumb} width={1920} height={1080} />
  <Still id="GtaBake-sky" component={BakeSky} width={1920} height={1080} />
  <Still id="GtaBake-far" component={BakeFar} width={3840} height={1080} />
  <Still id="GtaBake-mid" component={BakeMid} width={3840} height={1080} />
  <Still id="GtaBake-near" component={BakeNear} width={3840} height={1080} />
  <Still id="GtaBake-warehouse" component={BakeWarehouse} width={1920} height={1080} />
  <Still id="GtaBake-mansion" component={BakeMansion} width={1920} height={1080} />
  <Still id="GtaBake-treehouse" component={() => <><PD /><BakeTreehouse /></>} width={1920} height={1080} />
  <Composition id="AuraFarming" component={AuraFarming} durationInFrames={Math.round(short3.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="GlueFriends" component={GlueFriends} durationInFrames={Math.round(short4.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="LeoShort" component={LeoShort} durationInFrames={Math.round(short6.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Still id="LeoThumb" component={LeoThumb} width={1280} height={720} />
  <Composition id="ShadowShort" component={ShadowShort} durationInFrames={Math.round(short7.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Still id="ShadowThumb" component={ShadowThumb} width={1280} height={720} />
  <Composition id="MakeSenseShort" component={MakeSenseShort} durationInFrames={Math.round(short8.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Still id="MakeSenseThumb" component={MakeSenseThumb} width={1280} height={720} />
  <Composition id="FamilyDinner" component={FamilyDinner} durationInFrames={Math.round(familyDinnerTl.duration * FPS)} fps={FPS} width={1080} height={1920} />
  <Still id="FamilyDinnerThumb" component={FamilyDinnerThumb} width={1280} height={720} />
  <Composition id="Feast" component={Feast} durationInFrames={Math.round(feastTl.duration * FPS)} fps={FPS} width={1920} height={1080} />
  <Still id="FeastThumb" component={FeastThumb} width={1280} height={720} />
  <Composition id="Waterfall" component={Waterfall} durationInFrames={Math.round(waterfallTl.duration * FPS)} fps={FPS} width={1920} height={1080} />
  <Still id="WaterfallThumb" component={WaterfallThumb} width={1280} height={720} />
  <Composition id="SnackGames" component={Snack} durationInFrames={Math.ceil(snackTl.duration * FPS)} fps={FPS} width={1920} height={1080} />
  <Composition id="Waterfall2" component={Waterfall2} durationInFrames={Math.ceil(wf2.duration * FPS)} fps={FPS} width={1920} height={1080} />
  <Composition id="WifiDown" component={WifiDown} durationInFrames={Math.round(wifiTl.duration * 30)} fps={30} width={1080} height={1920} />
  <Composition id="SlothBreath" component={SlothBreath} durationInFrames={Math.round(slothTl.duration * 30)} fps={30} width={1080} height={1920} />
  <Composition id="TakeItSlow" component={TakeItSlow} durationInFrames={Math.round(slowTl.duration * 30)} fps={30} width={1080} height={1920} />
  <Composition id="WfRockShort" component={WfRockShort} durationInFrames={WF_ROCK_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="WifiDied" component={WifiDied} durationInFrames={Math.round(wifiMainTl.duration * 30)} fps={30} width={1920} height={1080} />
  <Composition id="WifiEpisode" component={WifiEpisode} durationInFrames={Math.round(wifiEpTl.duration * 30)} fps={30} width={1920} height={1080} />
  <Still id="WifiEpisodeThumb" component={WifiEpisodeThumb} width={1920} height={1080} />
  <Composition id="SneakEpisode" component={SneakEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="SneakEpisodeThumb" component={SneakEpisodeThumb} width={1920} height={1080} />
  <Composition id="SneakShort" component={SneakShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="SneakShortThumb" component={SneakShortThumb} width={1080} height={1920} />
  <Composition id="AntEpisode" component={AntEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="AntEpisodeThumb" component={AntEpisodeThumb} width={1920} height={1080} />
  <Composition id="AntShort" component={AntShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="AntShortThumb" component={AntShortThumb} width={1080} height={1920} />
  <Composition id="TwoDay" component={TwoDay} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="TwoDayThumb" component={TwoDayThumb} width={1920} height={1080} />
  <Composition id="TwoShort" component={TwoShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="TwoShortThumb" component={TwoShortThumb} width={1080} height={1920} />
  <Composition id="PhoneEpisode" component={PhoneEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="PhoneEpisodeThumb" component={PhoneEpisodeThumb} width={1920} height={1080} />
  <Composition id="PhoneShort" component={PhoneShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="PhoneShortThumb" component={PhoneShortThumb} width={1080} height={1920} />
  <Composition id="StormEpisode" component={StormEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="StormEpisodeThumb" component={StormEpisodeThumb} width={1920} height={1080} />
  <Composition id="StormShort" component={StormShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="StormShortThumb" component={StormShortThumb} width={1080} height={1920} />
  <Composition id="WordEpisode" component={WordEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="WordEpisodeThumb" component={WordEpisodeThumb} width={1920} height={1080} />
  <Composition id="WordShort" component={WordShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="WordShortThumb" component={WordShortThumb} width={1080} height={1920} />
  <Composition id="JayaEpisode" component={JayaEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="JayaEpisodeThumb" component={JayaEpisodeThumb} width={1920} height={1080} />
  <Composition id="JayaShort" component={JayaShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="JayaShortThumb" component={JayaShortThumb} width={1080} height={1920} />
  <Composition id="OlympicsEpisode" component={OlympicsEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="OlympicsEpisodeThumb" component={OlympicsEpisodeThumb} width={1920} height={1080} />
  <Composition id="OlyShort" component={OlyShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="OlyShortThumb" component={OlyShortThumb} width={1080} height={1920} />
  <Composition id="JobsEpisode" component={JobsEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="JobsEpisodeThumb" component={JobsEpisodeThumb} width={1920} height={1080} />
  <Composition id="JobShort" component={JobShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="JobShortThumb" component={JobShortThumb} width={1080} height={1920} />
  <Composition id="MysteryEpisode" component={MysteryEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="MysteryEpisodeThumb" component={MysteryEpisodeThumb} width={1920} height={1080} />
  <Composition id="MystShort" component={MystShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="MystShortThumb" component={MystShortThumb} width={1080} height={1920} />
  <Composition id="PowerEpisode" component={PowerEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="PowerEpisodeThumb" component={PowerEpisodeThumb} width={1920} height={1080} />
  <Composition id="PowerShort" component={PowerShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="PowerShortThumb" component={PowerShortThumb} width={1080} height={1920} />
  <Composition id="HeroesEpisode" component={HeroesEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="HeroesEpisodeThumb" component={HeroesEpisodeThumb} width={1920} height={1080} />
  <Composition id="HeroShort" component={HeroShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="HeroShortThumb" component={HeroShortThumb} width={1080} height={1920} />
  <Composition id="TrainingEpisode" component={TrainingEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="TrainingEpisodeThumb" component={TrainingEpisodeThumb} width={1920} height={1080} />
  <Composition id="TrainShort" component={TrainShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="TrainShortThumb" component={TrainShortThumb} width={1080} height={1920} />
  <Composition id="MosquitoEpisode" component={MosquitoEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="MosquitoEpisodeThumb" component={MosquitoEpisodeThumb} width={1920} height={1080} />
  <Composition id="MosqShort" component={MosqShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="MosqShortThumb" component={MosqShortThumb} width={1080} height={1920} />
  <Composition id="MovieEpisode" component={MovieEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="MovieEpisodeThumb" component={MovieEpisodeThumb} width={1920} height={1080} />
  <Composition id="MovieShort" component={MovieShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="MovieShortThumb" component={MovieShortThumb} width={1080} height={1920} />
  <Still id="WifiDiedThumb" component={WifiDiedThumb} width={1920} height={1080} />
  <Composition id="SwimRace" component={SwimRace} durationInFrames={Math.round(swimTl.duration * 30)} fps={30} width={1920} height={1080} />
  <Still id="SwimRaceThumb" component={SwimRaceThumb} width={1920} height={1080} />
  <Composition id="ZipSlowest" component={ZipSlowest} durationInFrames={Math.round(slowestTl.duration * 30)} fps={30} width={1920} height={1080} />
  <Still id="ZipSlowestThumb" component={ZipSlowestThumb} width={1920} height={1080} />
  <Still id="SlowThumb" component={SlowThumb} width={1080} height={1920} />
  <Still id="SlothThumb" component={SlothThumb} width={1080} height={1920} />
  <Still id="WifiThumb" component={WifiThumb} width={1080} height={1920} />
  <Still id="Waterfall2Thumb" component={Waterfall2Thumb} width={1920} height={1080} />
  <Still id="SnackThumb" component={SnackThumb} width={1920} height={1080} />
  <Composition id="SnackShort" component={SnackShort} durationInFrames={snackShortFrames} fps={FPS} width={1080} height={1920} />
  <Composition id="Day1" component={Day1} durationInFrames={Math.ceil(day1.duration * FPS)} fps={FPS} width={1920} height={1080} />
  <Composition id="JungleWrapped" component={JungleWrapped} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="JungleWrappedThumb" component={JungleWrappedThumb} width={1280} height={720} />
  <Composition id="SnoozeWrappedShort" component={SnoozeWrappedShort} durationInFrames={1020} fps={30} width={1080} height={1920} />
  <Still id="SnoozeWrappedThumb" component={SnoozeWrappedThumb} width={720} height={1280} />
  <Composition id="WhoTookTheSnacks" component={WhoTookTheSnacks} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="WhoTookTheSnacksThumb" component={WhoTookTheSnacksThumb} width={1280} height={720} />
  <Composition id="MangoDeceiveShort" component={MangoDeceiveShort} durationInFrames={1020} fps={30} width={1080} height={1920} />
  <Still id="MangoDeceiveThumb" component={MangoDeceiveThumb} width={720} height={1280} />
  <Still id="FifiPreview" component={FifiPreview} width={1440} height={1080} />
  <Still id="HugoPreview" component={HugoPreview} width={1920} height={1080} />
  <Composition id="HugoEpisode" component={HugoEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="HugoEpisodeThumb" component={HugoEpisodeThumb} width={1920} height={1080} />
  <Composition id="HugoShort" component={HugoShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="HugoShortThumb" component={HugoShortThumb} width={1080} height={1920} />
  <Composition id="XmasEpisode" component={XmasEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="XmasEpisodeThumb" component={XmasEpisodeThumb} width={1920} height={1080} />
  <Composition id="XmasShort" component={XmasShort} durationInFrames={1140} fps={30} width={1080} height={1920} />
  <Still id="XmasShortThumb" component={XmasShortThumb} width={1080} height={1920} />
  <Composition id="FifiEpisode" component={FifiEpisode} durationInFrames={9600} fps={30} width={1920} height={1080} />
  <Still id="FifiEpisodeThumb" component={FifiEpisodeThumb} width={1920} height={1080} />
  <Composition id="ShortFifi" component={ShortFifi} durationInFrames={1020} fps={30} width={1080} height={1920} />
  <Still id="ShortFifiThumb" component={ShortFifiThumb} width={1080} height={1920} />
  <Composition id="SongEpisode" component={SongEpisode} durationInFrames={9000} fps={30} width={1920} height={1080} />
  <Still id="SongEpisodeThumb" component={SongEpisodeThumb} width={1920} height={1080} />
  <Composition id="SongShort" component={SongShort} durationInFrames={1260} fps={30} width={1080} height={1920} />
  <Still id="SongShortThumb" component={SongShortThumb} width={1080} height={1920} />
  </>
);
