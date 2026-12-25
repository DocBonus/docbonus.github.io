/* ============================ WORD BANK ============================
   Edit this freely. Each meaning starts with a line like this:

     # Short title | question the player sees | example sentence | little graph

   Then one answer per line:

     answer | type | points | example, with the *key words* starred | extra forms | note

   type: v  regular verb   (adds -s, -ed, -ing to the first word)
         vv regular verb that doubles its last letter (drop, dropped)
         n  noun           (adds a plural)
         x  exactly as written; put every other form in "extra forms"
   note: start it with ! to flag the answer as too informal for the essay.

   Lines starting with "trap" score nothing and explain a common mistake:
     trap | wrong answer, other spelling | explanation

   Add new meanings at the END of a task, so saved flash card progress stays right.
   =================================================================== */
const TASK1_WORDS = `
# Going up | Name a way to say a number goes up. | The graph is *going up*. | up
go up | x | 30 | The price of bread *went up* from $1 to $3. | goes up,went up,gone up,going up | !Write "rise" or "increase" instead.
increase | v | 40 | Car sales *increased* from 20,000 to 35,000.
rise | x | 60 | The number of tourists *rose* to 5 million in 2010. | rises,rose,risen,rising
grow | x | 90 | The city's population *grew* by 2 million. | grows,grew,grown,growing,growth
move up | x | 140 | The figure *moved up* from 15% to 19%. | moves up,moved up,moving up
climb | v | 220 | Visitor numbers *climbed* steadily to 900,000.
jump | v | 240 | Exports *jumped* from 12 to 30 tonnes in one year.
double | v | 250 | The number of students *doubled*, from 200 to 400. |  | Only for exactly, or almost exactly, twice as much.
gain | v | 300 | Trains *gained* 8% more passengers in 2005.
triple | v | 320 | Online sales *tripled*, from $10 million to $30 million. | treble,trebled,trebles
expand | v | 350 | The market *expanded* by 20% after 1995. | expansion
upward trend | n | 360 | Car ownership shows an *upward trend* from 1980 to 2010. | upwards trend
shoot up | x | 380 | Demand for masks *shot up* in 2020. | shoots up,shot up,shooting up | !Write "surge" or "soar" instead.
spike | v | 400 | Electricity use *spikes* at 7 p.m., then falls again. |  | A sudden rise that usually comes straight back down.
soar | v | 430 | House prices *soared* from $90,000 to $300,000.
skyrocket | v | 450 | Smartphone sales *skyrocketed* from 5 to 120 million. |  | Only for a very large rise.
surge | v | 480 | Coal imports *surged* to 80 million tonnes in 2008.
rocket | v | 520 | Internet use *rocketed* from 10% to 85%. |  | Only for a very large rise.
leap | v | 560 | Gym membership *leapt* from 5,000 to 14,000. | leapt
strengthen | v | 600 | The dollar *strengthened* against the euro. | | Best for currencies and economies.
quadruple | v | 620 | Sales *quadrupled*, from 5,000 to 20,000. | | Only for four times as much.
multiply | v | 640 | The number of coffee shops *multiplied* during the 1990s.
advance | v | 660 | The share price *advanced* to $42.
escalate | v | 680 | The cost of healthcare *escalated* after 2005. | escalation | Mostly for costs and problems.
mount | v | 760 | The company's debts *mounted* to $6 million.
upturn | n | 780 | There was an *upturn* in employment in 2012.
swell | v | 820 | The population *swelled* to 9 million by 2015. | swollen
uptick | n | 850 | There was a small *uptick* in bus travel in May.
balloon | v | 870 | Spending on defence *ballooned* to $90 billion.
burgeon | v | 950 | Tourism *burgeoned*, reaching 30 million visitors a year.
trap | raise, raised, raises, raising | "Raise" needs an object (they raised prices). A figure rises by itself.
trap | arise, arose, arises | "Arise" means a problem or situation appears. You want "rise".
trap | ascend, ascended, ascends | "Ascend" is for moving upwards, like a climber. Figures don't ascend.

# Going down | Name a way to say a number goes down. | The graph is *going down*. | down
go down | x | 30 | The price of computers *went down* after 2008. | goes down,went down,gone down,going down | !Write "fall" or "decrease" instead.
decrease | v | 40 | The number of farms *decreased* to 1,500.
get lower | x | 40 | The rate *got lower* every year. | gets lower,got lower,getting lower,lower | !Write "fall" or "decrease" instead.
fall | x | 60 | Coal use *fell* from 60% to 25%. | falls,fell,fallen,falling
drop | vv | 80 | Attendance *dropped* by a third in 2003.
decline | v | 110 | Newspaper sales *declined* every year from 2000.
reduce | v | 140 | Water use *was reduced* by 20%. | reduction,reductions,was reduced,be reduced | Say a figure "was reduced", not that it "reduced".
crash | v | 300 | The share price *crashed* from $50 to $4. |  | Dramatic. Best kept for prices and markets.
dip | vv | 330 | Ice cream sales *dipped* slightly in April.
downward trend | n | 360 | Smoking rates show a *downward trend* from 1970. | downwards trend
shrink | x | 420 | The workforce *shrank* from 8,000 to 3,000. | shrinks,shrank,shrunk,shrinking
plummet | v | 440 | Film camera sales *plummeted* from 20 million to 2 million.
sink | x | 460 | The unemployment rate *sank* to just 4%. | sinks,sank,sunk,sinking
plunge | v | 490 | The oil price *plunged* from $110 to $45.
collapse | v | 500 | Demand for typewriters *collapsed* in the 1990s.
halve | v | 540 | The number of farms *halved*, from 12,000 to 6,000.
slide | x | 560 | The party's support *slid* from 40% to 31%. | slides,slid,sliding
slip | vv | 600 | Japan's share *slipped* from 22% to 20%.
weaken | v | 610 | The pound *weakened* in 2016. | | Best for currencies and economies.
slump | v | 620 | Car production *slumped* to 1 million in 2009.
tumble | v | 640 | Train travel *tumbled* from 45% to 12%.
diminish | v | 680 | The gap between men and women *diminished* over time.
downturn | n | 740 | There was a *downturn* in tourism from 2001 to 2003.
contract | v | 790 | The industry *contracted* by 6% in 2009. | contraction,contractions
nosedive | v | 830 | Sales *nosedived* in the last three months of the year. | nose dive,nose dived | !Vivid, but it sounds like a news headline.
taper off | v | 840 | After the peak, sales *tapered off*. | taper,tapers,tapered | It means falling slowly towards the end.
dwindle | v | 860 | The number of tigers *dwindled* to under 4,000.
recede | v | 890 | The water level *receded* by 2 metres.
subside | v | 900 | Demand for heating *subsided* after February.
wane | v | 930 | Interest in the magazine *waned* after 2012.
trap | descend, descended, descends | "Descend" is for moving downwards, like a plane. Figures don't descend.
trap | downgrade, downgraded | "Downgrade" means giving something a lower rating.

# Going up and down | Name a way to say a number keeps going up and down. | The graph is *going up and down*. | wave
go up and down | x | 40 | The price of rice *went up and down* all year. | goes up and down,went up and down,going up and down,up and down,ups and downs | !Write "fluctuate" instead.
rise and fall | x | 110 | The number of visitors *rises and falls* with the seasons. | rises and falls,rose and fell,rising and falling
fluctuate | v | 120 | Rainfall *fluctuated* between 60 and 95 mm. | fluctuation,fluctuations
bounce back and forth | v | 150 | The rate *bounced back and forth* between 5% and 9%. | back and forth,go back and forth | !Write "fluctuate" or "oscillate" instead.
vary | v | 160 | Monthly sales *varied* from 200 to 450 units. | variation,variations,variable
bounce around | v | 200 | The figure *bounced around* for ten years. | bounce,bounced,bounces | !Write "fluctuate" instead.
unstable | x | 230 | Oil prices were *unstable* from 1973 to 1985. | instability
unpredictable | x | 300 | Sales were *unpredictable*, with no clear pattern. | unpredictably
uneven | x | 360 | Growth was *uneven* between 2000 and 2010. | unevenly
inconsistent | x | 380 | Growth was *inconsistent*: 6% one year and 1% the next. | inconsistently,inconsistency
irregular | x | 420 | The line follows an *irregular* pattern after 1990. | irregularly
rollercoaster | x | 440 | Gold prices had a *rollercoaster* year. | roller coaster,roller coaster ride | !Good in Speaking, too casual for Task 1.
wobble | v | 460 | The rate *wobbled* around 5%. |  | !Write "fluctuate slightly" instead.
swing | x | 480 | The temperature *swung* between -10 and 25 degrees. | swings,swung,swinging
volatile | x | 520 | The oil price was *volatile*, moving between $40 and $110. | volatility
zigzag | vv | 560 | The line *zigzags* between 10 and 20. | zig zag | !Describes the line on the page, not the data.
erratic | x | 640 | Rice production was *erratic* until 1985. | erratically
oscillate | v | 780 | The temperature *oscillates* between 18 and 24 degrees. | oscillation,oscillations
seesaw | v | 820 | The two currencies *seesawed* for most of 2009. | see saw,see sawed
waver | v | 850 | Public support *wavered* between 45% and 52%.
trap | vacillate, vacillated | People vacillate when they can't decide. Figures fluctuate.
trap | change, changed, changes | "Change" could mean one move in one direction. Find a word for repeated movement.

# Staying the same | Name a way to say a number does not change. | The graph is *staying the same*. | flat
stay the same | x | 40 | The number of schools *stayed the same* for ten years. | same,the same,stays the same,stayed the same,remain the same,remained the same
not move | x | 60 | The figure *did not move* for three years. | did not move,does not move | !Write "remain stable" instead.
stable | x | 110 | The birth rate was *stable* at 7%. | stability,remain stable,stay stable
unchanged | x | 130 | The price was *unchanged* at $15. | not change,did not change,no change,does not change
steady | x | 170 | Imports were *steady* at 50 tonnes a year. | remain steady,stay steady
constant | x | 180 | The temperature is *constant* at 20 degrees. | constantly
consistent | x | 260 | Spending was *consistent*, at about $300 a month. | consistently
flat | x | 300 | Wages were *flat* from 2008 to 2013.
level off | v | 330 | After rising to 60%, the figure *levelled off*. | levelled off,levelling off
stabilise | v | 380 | Prices rose quickly, then *stabilised* at $30. | stabilize,stabilized,stabilizes,stabilizing
level out | v | 400 | Demand *levelled out* at 2 million in 1995. | levelled out,levelling out
plateau | v | 480 | Sales *plateaued* at 2 million units after 2015. | plateaux,reach a plateau,reached a plateau
hold steady | x | 540 | The birth rate *held steady* at 2.1 until 1980. | holds steady,held steady,holding steady
even out | v | 560 | By week ten, the numbers had *evened out*. | evens out,evened out
settle | v | 590 | Prices rose, then *settled* at $30. | settle at,settled at,settles at
static | x | 620 | The number of teachers was *static* at 450.
flatten out | v | 650 | The curve *flattens out* after week six. | flatten,flattened,flattens
hover around | v | 690 | The unemployment rate *hovered around* 5%. | hover,hovered,hovers,hover at,hovered at | It means staying close to a value, with tiny movements.
stagnate | v | 760 | Wages *stagnated* at $20,000 for ten years. | stagnant,stagnation | It suggests growth was expected but didn't come.
flatline | v | 780 | Investment *flatlined* after 2008. | flat line,flat lined | !Common in news reports, a little casual here.
unvarying | x | 880 | The share was *unvarying* at 12% in all five years.

# Reaching the highest point | Name a way to talk about the top of a graph. | The graph is at its *highest point*. | peak
highest point | n | 40 | Sales reached their *highest point* in 2006. | highest,the highest,reach its highest point,reached its highest point
the top | x | 80 | The line reaches *the top* in 2008. | top,reach the top,reached the top | !Write "peaked" instead.
peak | v | 90 | The number of visitors *peaked* at 72,000 in July. | reach a peak,reached a peak,reach its peak,reached its peak,hit a peak
maximum | x | 150 | Production reached a *maximum* of 90 tonnes. | max,reach a maximum,reached a maximum
high point | n | 330 | The *high point* was 3 million visitors, in 1998.
hit a high | x | 370 | Exports *hit a high* of 40 million tonnes. | reach a high,reached a high,hits a high,hit its high
record high | n | 420 | Tourism reached a *record high* in 2019. | hit a record high,reach a record high
all time high | n | 480 | The gold price reached an *all-time high* of $2,000. | reach an all time high,hit an all time high
top out | vv | 760 | The interest rate *topped out* at 14%.
culminate | v | 790 | The rise *culminated in* a peak of 85% in 2010. | culminate in,culminated in,culmination | Follow it with "in": the rise culminated in a peak of 85%.
pinnacle | n | 820 | Cinema attendance reached its *pinnacle* in 1946.
crest | v | 850 | The number of cases *crested* in May.
apex | x | 880 | The curve reaches its *apex* in 2003.
zenith | x | 930 | Coal production reached its *zenith* in 1913.
trap | peek, peeked, pick, picked, pique | Listen to the vowel and check the spelling: p-e-a-k.
trap | climax | "Climax" is for stories and events, not data.

# Reaching the lowest point | Name a way to talk about the bottom of a graph. | The graph is at its *lowest point*. | low
lowest point | n | 40 | Sales were at their *lowest point* in 1993. | lowest,the lowest,reach its lowest point,reached its lowest point
the bottom | x | 100 | House prices reached *the bottom* in 2009. | bottom,hit the bottom,reach the bottom,hit bottom | !Write "reached its lowest point" instead.
minimum | x | 150 | Traffic falls to a *minimum* at 3 a.m. | min,reach a minimum,reached a minimum
low point | n | 300 | The *low point* was 200 visitors, in February.
hit a low | x | 330 | The figure *hit a low* of 8% in 2002. | reach a low,reached a low,hits a low,fall to a low,fell to a low
rock bottom | x | 360 | Ticket sales hit *rock bottom* in 2001. | hit rock bottom | !An idiom. Keep it for Speaking.
record low | n | 420 | Unemployment fell to a *record low* of 2%. | hit a record low,reach a record low
all time low | n | 480 | Newspaper sales are at an *all-time low*. | hit an all time low
bottom out | v | 560 | The oil price *bottomed out* at $26.
touch bottom | x | 620 | The market *touched bottom* in March. | touches bottom,touched bottom | !More common in news reports.
trough | n | 640 | The graph shows a *trough* in 1982, at 15%. | reach a trough,hit a trough | The opposite of a peak on a graph.
low ebb | x | 860 | Trade was at a *low ebb* from 1940 to 1945. | lowest ebb
nadir | n | 950 | Production reached its *nadir* in 1945.

# Big or fast changes | Describe a big or fast change. Adjectives and adverbs both count. | There was a *big* rise. | upfast
a lot | x | 20 | The number of cars rose *a lot*. | lots | !Write "considerably" or "significantly" instead.
big | x | 30 | There was a *big* rise in 2003. | large,bigger | !Write "substantial" or "considerable" instead.
fast | x | 50 | The *fastest* growth was in Asia. | quick,quickly,fastest
huge | x | 90 | There was a *huge* rise in demand for oil. | hugely,enormous,enormously | !Write "dramatic" or "substantial" instead.
massive | x | 110 | There was a *massive* drop in sales. | massively | !Write "dramatic" or "substantial" instead.
strong | x | 130 | There was *strong* growth in Asia. | strongly
rapid | x | 140 | The city grew *rapidly* after 1960. | rapidly
significant | x | 160 | Car use rose *significantly*, from 20% to 65%. | significantly
sharp | x | 200 | There was a *sharp* fall, from 80% to 30%. | sharply
dramatic | x | 210 | The price rose *dramatically* in 1973. | dramatically
sudden | x | 240 | There was a *sudden* rise in May. | suddenly
extreme | x | 300 | The most *extreme* change was in July. | extremely
considerable | x | 320 | The gap grew *considerably* after 2000. | considerably
noticeable | x | 350 | There was a *noticeable* rise in cycling. | noticeably
substantial | x | 380 | Costs fell *substantially*, from $900 to $300. | substantially
notable | x | 400 | The most *notable* change was in train travel. | notably
steep | x | 420 | There was a *steep* climb from 1990 to 1995. | steeply
drastic | x | 480 | The number of fish fell *drastically* after 1980. | drastically
striking | x | 580 | There was a *striking* rise in home working. | strikingly
exponential | x | 620 | Internet use grew *exponentially*, doubling every year. | exponentially | Only when the growth itself keeps speeding up, not for any big rise.
marked | x | 640 | There was a *marked* rise in the number of women at work. | markedly
swift | x | 660 | There was a *swift* recovery in 2010. | swiftly
abrupt | x | 720 | There was an *abrupt* fall in March. | abruptly
pronounced | x | 800 | The fall was most *pronounced* in Spain, at 30%.
precipitous | x | 960 | There was a *precipitous* drop, from 90% to 10%. | precipitously | For a very steep fall.
trap | very | "Very" needs another word after it. Which word?

# Small or slow changes | Describe a small or slow change. Adjectives and adverbs both count. | There was a *small* rise. | small
a little | x | 20 | Sales rose *a little* in June. | a bit,little,little bit,a little bit | !Write "slightly" instead.
small | x | 30 | There was a *small* rise, from 10% to 11%.
slow | x | 40 | The figure rose *slowly* over 20 years. | slowly
not much | x | 40 | The figure did *not change much*. | not a lot,not change much,did not change much | !Write "slightly" instead.
tiny | x | 70 | There was a *tiny* drop in March. |  | !Write "marginal" or "slight" instead.
slight | x | 120 | Exports fell *slightly*, from 52 to 50 tonnes. | slightly
gradual | x | 150 | The figure rose *gradually* from 10% to 20%. | gradually
steady | x | 190 | There was a *steady* rise over ten years. | steadily
step by step | x | 200 | The number grew *step by step*. | bit by bit,little by little | !Write "gradually" instead.
minor | x | 230 | There were only *minor* changes from 2000 to 2005.
moderate | x | 340 | There was a *moderate* rise of 8%. | moderately
gentle | x | 380 | The line shows a *gentle* rise after 1990. | gently
minimal | x | 440 | The change was *minimal*, at less than 1%. | minimally
limited | x | 460 | There was only *limited* growth, at 1%.
modest | x | 480 | There was a *modest* rise of 3%. | modestly
subtle | x | 520 | There was a *subtle* change in the last two years. | subtly
marginal | x | 560 | The figure rose *marginally*, from 50% to 51%. | marginally
progressive | x | 620 | The number of smokers fell *progressively* each year. | progressively
negligible | x | 760 | The difference was *negligible*, at 0.2%. | negligibly
incremental | x | 780 | Prices rose in *incremental* steps of $1. | incrementally
minute | x | 800 | The change was *minute*, at just 0.1%. | minutely
fractional | x | 840 | There was a *fractional* rise, from 7.1% to 7.2%. | fractionally
imperceptible | x | 930 | The change from 2001 to 2002 was almost *imperceptible*. | imperceptibly

# Numbers that are not exact | Name a way to say a number is close, but not exact. | *About* 40% of people cycle to work. | about
about | x | 20 | *About* 40% of adults cycle to work.
around | x | 30 | *Around* 3,000 people took part.
almost | x | 60 | *Almost* half of the money was spent on housing.
nearly | x | 60 | *Nearly* 80% of families owned a car.
over | x | 90 | *Over* 70% of homes had a computer.
under | x | 90 | *Under* 10% of people walked to work.
approximately | x | 120 | *Approximately* 65% of people lived in cities. | approximate,approx
roughly | x | 160 | *Roughly* one in five people took the bus. | rough
close to | x | 200 | The figure was *close to* 60% in 2010. | near,near to
just over | x | 240 | *Just over* a quarter (26%) chose tea. | slightly over,slightly more than,a little over,just above
just under | x | 240 | *Just under* half (49%) had a job. | slightly under,slightly less than,a little under,just below
more or less | x | 280 | The share was *more or less* 30%. |  | !Write "roughly" instead.
or so | x | 420 | Prices fell for ten years *or so*. |  | !Write "approximately" instead.
an estimated | x | 460 | *An estimated* 2 million people moved. | estimated | Only when the figure really is an estimate.
virtually | x | 480 | *Virtually* all homes (99%) had electricity.
give or take | x | 500 | The total was 500, *give or take*. |  | !Good in Speaking, too casual for Task 1.
some | x | 560 | *Some* 300 factories closed that year.
approaching | x | 620 | By 2015, the figure was *approaching* 90%. | approach
in the region of | x | 740 | The bridge cost *in the region of* $4 million. | in the region
circa | x | 800 | The first map shows the town *circa* 1850. |  | For dates, not amounts.
just shy of | x | 820 | The figure was *just shy of* 50%, at 49.6%. | shy of
on the order of | x | 860 | Losses were *on the order of* 10%. | in the order of,of the order of
in the vicinity of | x | 880 | The total was *in the vicinity of* 7,000. | in the vicinity
or thereabouts | x | 900 | The total was 500, *or thereabouts*. | thereabouts | !Good in Speaking, unusual in Task 1.

# One number is bigger | Name a way to say one number is bigger than another. | Tea sales are *higher than* coffee sales. | more
more than | x | 20 | *More than* 60% of women read every day. | more
higher than | x | 40 | Rents in London were *higher than* in Paris. | higher
bigger than | x | 40 | Asia's share was *bigger than* Europe's. | bigger,larger than,larger
greater than | x | 90 | The number of buses was *greater than* the number of trams. | greater
above | x | 110 | The figure for Spain was *above* the figure for Italy.
beat | x | 140 | Coffee *beat* tea in every year. | beats,beaten,beating | !Write "exceeded" instead.
come first | x | 200 | France *came first*, with 80 million visitors. | comes first,came first,rank first,ranked first,ranks first
ahead of | x | 240 | France was *ahead of* Italy until 2005. | ahead
exceed | v | 260 | Imports *exceeded* exports from 1998. | in excess of
lead | x | 300 | Brazil *led* with 45 million bags of coffee. | leads,led,leading
overtake | x | 320 | Mobile phones *overtook* landlines in 2003. | overtakes,overtook,overtaken,overtaking | For the moment one line crosses above another.
dominate | v | 380 | Coal *dominated*, with 80% of all energy. | dominant,dominance
surpass | v | 420 | China *surpassed* Germany in 2009.
top | vv | 460 | Spending on food *topped* all the other categories.
outnumber | v | 480 | Women *outnumbered* men by two to one. |  | For things you can count.
outperform | v | 540 | Girls *outperformed* boys in all three tests. |  | For results and performance.
pull ahead of | v | 580 | Trains *pulled ahead of* buses in 2011. | pull ahead,pulled ahead
outpace | v | 700 | Growth in Asia *outpaced* growth in Europe. |  | For comparing speed of growth.
outstrip | vv | 760 | Demand for homes *outstripped* supply.
outweigh | v | 780 | The number of buyers *outweighed* the number of sellers.
dwarf | v | 820 | US spending ($600bn) *dwarfed* Canada's ($20bn). |  | Only for a very large gap.
eclipse | v | 900 | Streaming *eclipsed* DVD sales in 2015.
trap | better than, better | A bigger number isn't always better. Describe size, not quality.
trap | over | "Over" works with a number (over 50%). Here you need to compare two figures.

# Part of a whole | Name a way to say how big one part of the whole is. | Rent *makes up* 25% of spending. | share
make up | x | 90 | Students *made up* 40% of visitors. | makes up,made up,making up
account for | v | 160 | Transport *accounts for* a third of all pollution.
take up | x | 200 | Rent *takes up* half of a family's money. | takes up,took up,taken up,taking up
be made up of | x | 220 | The group is *made up of* 30% children. | made up of,is made up of | The whole comes first: the group is made up of 30% children.
consist of | v | 240 | The diet *consisted of* 60% rice. |  | The whole comes first: the diet consisted of 60% rice.
represent | v | 280 | Oil *represents* 35% of the energy used.
contribute | v | 340 | Farming *contributed* 12% of the country's income. | contribute to,contributed to
form | v | 360 | Retired people *formed* the largest group, at 38%.
amount to | v | 400 | Food waste *amounted to* 9% of the total. | amount,amounted
responsible for | x | 420 | Factories were *responsible for* 45% of water use. | be responsible for
comprise | v | 460 | The workforce *comprised* 70% women. |  | The whole comes first: the workforce comprised 70% women.
occupy | v | 480 | Forests *occupy* 30% of the land. |  | Best for land, space and time.
composed of | x | 500 | The class is *composed of* 80% girls and 20% boys. | compose,composed,be composed of
constitute | v | 540 | Exports *constituted* 20% of the economy.
consume | v | 600 | Heating *consumes* 40% of the energy. | | Best for energy, time and money.
claim | v | 660 | The top brand *claimed* 28% of the market.
equate to | v | 720 | This *equates to* one in six homes. | equate
lion's share | x | 780 | Heating took the *lion's share* of energy, at 70%. | lions share,the lion's share | An idiom for the largest part.
trap | consist, consists, consisted | Nearly. "Consist" needs a small word after it.
trap | include, included, includes, including | "Include" names some members of a group. It doesn't give a share.

# Going up again after a fall | Name a way to say a number rises again after a fall. | The graph is *going back up*. | recover
get better | x | 40 | The figures *got better* in 2012. | gets better,got better,getting better | !Write "improve" or "recover" instead.
go back up | x | 50 | After falling to 20%, sales *went back up*. | goes back up,went back up,going back up | !Write "recover" instead.
improve | v | 80 | After a bad year, sales *improved* in 2010. | improvement
recover | v | 90 | Tourism fell in 2009 but *recovered* by 2011. | recovery,recoveries
come back | x | 110 | Demand *came back* in the spring. | came back,comes back,comeback,make a comeback | !Write "recover" instead.
return to | v | 140 | After the fall, the price *returned to* $50. | return,returned,returns
bounce back | v | 180 | Prices fell in May but *bounced back* in June. |  | !Fairly casual. "Rebound" is the formal version.
pick up | v | 260 | After a slow start, sales *picked up* in April.
climb back | v | 300 | After falling to 40%, the figure *climbed back* to 60%. | climb back up,climbed back up
rebound | v | 340 | Car sales fell in 2008 but *rebounded* in 2010.
regain | v | 480 | Trains *regained* their earlier share of 30%. | regain ground,regained ground | It needs an object: regained its share.
turnaround | n | 520 | After years of losses, there was a *turnaround* in 2003. | turn around,turned around
revive | v | 560 | After a long fall, exports *revived* in 1998. | revival,revivals
rally | v | 600 | The dollar fell in May but *rallied* in June. |  | Best for prices, shares and currencies.
upswing | n | 740 | After the crisis, there was an *upswing* in sales.
resurgence | x | 780 | There was a *resurgence* in vinyl sales after 2008. | resurge,resurged,resurgent
recoup | v | 820 | The company *recouped* its losses by 2014. |  | It needs an object: recouped its losses.
claw back | v | 860 | Shops *clawed back* half of their lost sales. |  | It means recovering slowly and with difficulty.
trap | recuperate, recuperated, heal, healed | That's for people getting better after an illness.

# What a chart does | Name a verb for what a chart, table or map does. | The chart *shows* sales in 2010. | bars
show | v | 20 | The chart *shows* how much people spent on food. | shown
give information about | x | 90 | The table *gives information about* five cities. | gives information about,gives information on,give information on,give information
compare | v | 130 | The chart *compares* three countries. | comparison
describe | v | 150 | The diagram *describes* how paper is made.
provide information about | x | 160 | The chart *provides information about* water use. | provides information about,provides information on,provide information on,provide information
illustrate | v | 180 | The graph *illustrates* changes in travel from 1990 to 2010. | illustration
present | v | 220 | The table *presents* data on housing in six cities.
display | v | 240 | The chart *displays* the rainfall for each month.
indicate | v | 260 | The figures *indicate* that more people cycle now.
summarise | v | 300 | The table *summarises* the results of a survey. | summarize,summarizes,summarized
represent | v | 320 | The blue line *represents* sales of tea.
demonstrate | v | 340 | The graph *demonstrates* that prices rose every year.
give a comparison of | x | 340 | The table *gives a comparison of* four cities. | gives a comparison of,provide a comparison of,provides a comparison of
highlight | v | 360 | The chart *highlights* the differences between rich and poor.
reveal | v | 380 | The graph *reveals* that fewer people smoke today.
depict | v | 420 | The diagram *depicts* the life cycle of a salmon.
examine | v | 420 | The table *examines* water use in six countries.
break down | x | 440 | The pie chart *breaks down* a family's spending. | breaks down,broke down,broken down
outline | v | 480 | The diagram *outlines* how glass is recycled.
detail | v | 620 | The table *details* the energy used by each country.
portray | v | 640 | The maps *portray* the town in 1950 and today.
plot | vv | 680 | The graph *plots* income against age.
provide a breakdown of | x | 700 | The pie chart *provides a breakdown of* costs. | provides a breakdown of,give a breakdown of,gives a breakdown of,breakdown
chart | v | 740 | The graph *charts* the growth of the city since 1900.
set out | x | 760 | The table *sets out* the results for each region. | sets out
trace | v | 790 | The graph *traces* the birth rate since 1900.
delineate | v | 930 | The map *delineates* the new factory area.
trap | tell, tells, told, say, says, talk about, talks about | People tell and say. A chart needs a different verb.

# Contrasting two numbers | Name a word or phrase that links two different trends. | Tea sales fell, *but* coffee sales rose. | cross
but | x | 20 | Tea sales fell, *but* coffee sales rose.
however | x | 50 | Tea sales fell. *However*, coffee sales rose.
while | x | 90 | Tea sales fell, *while* coffee sales rose. | whilst
although | x | 110 | *Although* tea sales fell, coffee sales rose.
compared to | x | 120 | Men spent $40, *compared to* $25 for women. | compared with,compare to,compare with
on the other hand | x | 130 | Tea sales fell. Coffee sales, *on the other hand*, rose.
though | x | 140 | Tea sales fell, *though* only by 2%.
whereas | x | 160 | Tea sales fell, *whereas* coffee sales rose.
even though | x | 170 | *Even though* prices rose, sales did not fall.
in contrast | x | 200 | Tea sales fell. *In contrast*, coffee sales rose. | contrast,in contrast to
despite | x | 220 | *Despite* higher prices, sales rose by 5%. | in spite of | Use a noun after it, not a full sentence.
in comparison | x | 240 | Tea sales rose by 30%. Coffee, *in comparison*, rose by 5%. | in comparison with,in comparison to,by comparison
by contrast | x | 260 | Tea sales fell. Coffee sales, *by contrast*, rose.
at the same time | x | 260 | Tea sales fell. *At the same time*, coffee sales rose.
unlike | x | 280 | *Unlike* tea, coffee became more popular.
yet | x | 380 | Prices rose, *yet* people bought more.
versus | x | 420 | In 2010 the figure was 40%, *versus* 25% in 1990. | vs | !Write "compared with" instead.
as opposed to | x | 480 | In France 50% used trains, *as opposed to* 12% in Italy.
conversely | x | 520 | Cities gained people. *Conversely*, villages lost them.
in stark contrast | x | 580 | Sales doubled in China. *In stark contrast*, sales in Japan halved. | stark contrast,in sharp contrast,in marked contrast
the reverse is true | x | 780 | In France more men smoke. In Spain, *the reverse is true*. | the opposite is true,the reverse was true,the opposite was true
trap | on the contrary | "On the contrary" denies a statement. To compare figures, use "in contrast".
trap | besides, moreover, furthermore, in addition, also | That adds a similar point. You need one that shows a difference.

# One number is smaller | Name a way to say one number is smaller than another. | Coffee sales are *lower than* tea sales. | less
less than | x | 20 | Men spent *less than* women. | less
lower than | x | 40 | Rents in Rome were *lower than* in Paris. | lower
smaller than | x | 40 | Italy's share was *smaller than* France's. | smaller
fewer than | x | 90 | *Fewer than* 200 people came by bike. | fewer | For things you can count.
below | x | 110 | The figure for Italy was *below* 20%. | beneath
under | x | 90 | *Under* 10% of people walked to work.
not as high as | x | 160 | Coffee sales were *not as high as* tea sales. | not so high as,not as many as,not as much as,not as big as
behind | x | 240 | Italy was *behind* France until 2005.
come last | x | 280 | Greece *came last*, with 2 million visitors. | comes last,came last,rank last,ranked last,ranks last
fall behind | x | 380 | Buses *fell behind* trains in 2011. | falls behind,fell behind,fallen behind,falling behind
fall short of | x | 620 | Sales *fell short of* the 5 million target. | falls short of,fell short of,falling short of
lag behind | vv | 660 | Italy *lagged behind* France by 10%. | lag,lagged,lags
a fraction of | x | 700 | Bike sales were *a fraction of* car sales. | | Only when the number is much smaller.
trail | v | 760 | Coffee *trailed* tea by 2 million cups. | trail behind,trails behind,trailed behind
pale in comparison | x | 880 | Tea sales *pale in comparison* with coffee sales. | pales in comparison,paled in comparison | Only for a very big difference.
trap | minor than, inferior to, inferior | "Inferior" means worse, not smaller. Describe size, not quality.

# Two numbers are the same | Name a way to say two numbers are equal or almost equal. | The two figures are *the same*. | same
the same as | x | 20 | The figure for Spain was *the same as* for Italy. | the same,same,same as
equal | x | 60 | The two shares were *equal*, at 25% each. | equal to,equally,equalled,equals
similar | x | 60 | The figures for men and women were *similar*. | similar to,similarly
as high as | x | 130 | Tea sales were *as high as* coffee sales. | just as high as,as many as,as much as,as big as
no difference | x | 180 | There was *no difference* between boys and girls.
identical | x | 260 | The two figures were *identical*, at 34%. | identical to
match | v | 340 | Online sales *matched* shop sales in 2015.
comparable | x | 420 | Spending in the two cities was *comparable*. | comparable to
equivalent | x | 440 | The two totals are *equivalent*. | equivalent to
level | x | 480 | The two countries were *level* at 40%. | level with
in line with | x | 580 | Growth in Spain was *in line with* growth in Italy.
evenly split | x | 600 | Votes were *evenly split*, at 50% each. | split evenly,evenly divided
converge | v | 740 | The two lines *converge* in 2010. | convergence | Two different numbers move closer until they meet.
on a par with | x | 780 | Tea was *on a par with* coffee in 2005. | on par with,on a par,on par
mirror | v | 800 | The line for tea *mirrors* the line for coffee. | | The two lines have the same shape.
be neck and neck | x | 640 | The two brands were *neck and neck*. | neck and neck | !Good for races and Speaking.
trap | alike with, same with | Say "the same as" or "similar to".

# The next step in a process | Name a word or phrase that starts the next step in a diagram. | *Then*, the glass is washed. | steps
then | x | 20 | *Then*, the glass is washed.
next | x | 30 | *Next*, the paper is sorted. | the next step,next step
after that | x | 50 | *After that*, the milk is heated. | after this,after
second | x | 60 | *Second*, the wood is cut. | secondly,third,thirdly
later | x | 100 | The bricks are dried. *Later*, they are sold. | later on
afterwards | x | 160 | *Afterwards*, the tea is packed. | afterward
once | x | 220 | *Once* the clay is dry, it is baked. | once this is done,once this is complete | "Once" joins two steps in one sentence.
following this | x | 280 | *Following this*, the beans are roasted. | following that
at this point | x | 380 | *At this point*, sugar is added. | at this stage
in the next stage | x | 320 | *In the next stage*, the glass is melted. | at the next stage,the next stage,next stage,in the following stage,the following stage,the following step
subsequently | x | 480 | *Subsequently*, the fish return to the river. | subsequent
from there | x | 540 | *From there*, the water flows to homes.
in turn | x | 640 | The steam turns a wheel. This, *in turn*, makes electricity.
thereafter | x | 760 | *Thereafter*, the eggs hatch every two weeks.
whereupon | x | 940 | The glass is cooled, *whereupon* it becomes hard.
trap | finally, lastly, last | That starts the last step, not the next one.
trap | first, firstly, to begin with | That starts the first step, not the next one.

# Talking about a time period | Name a way to say when something happened on a graph. | Sales rose *from 2000 to 2010*. | period
in | x | 20 | *In* 2005, sales were 3 million.
from 2000 to 2010 | x | 40 | Sales rose *from 2000 to 2010*. | from to,from,to
between 2000 and 2010 | x | 60 | Sales rose *between 2000 and 2010*. | between and,between
during | x | 80 | Sales rose *during* the 1990s.
after | x | 60 | *After* 2005, sales fell. | before
by | x | 140 | *By* 2010, sales were 5 million. | | It means at that time or earlier.
since | x | 120 | Sales have risen *since* 2000. | | Use it with the present perfect: have risen.
until | x | 130 | Sales rose *until* 2005. | till,up to,up until
over the period | x | 260 | Sales doubled *over the period*. | during the period,over the whole period,over this period,over
throughout | x | 300 | Prices were high *throughout* the 1990s. | throughout the period
at the beginning of the period | x | 280 | *At the beginning of the period*, sales were 2 million. | at the start of the period,at the beginning,at the start,in the beginning,at the end of the period
the following year | x | 360 | Sales fell *the following year*. | in the following year,the next year,in the following years,the following years
over the course of | x | 520 | Sales doubled *over the course of* ten years. | in the course of
initially | x | 440 | *Initially*, sales were low, at 2,000. | initial,at first
the decade | x | 400 | Prices tripled over *the decade*. | decade,over the decade,a decade,in the decade | A decade is ten years.
prior to | x | 660 | *Prior to* 1990, few people had phones.
at the outset | x | 860 | *At the outset*, both figures were 10%. | from the outset,outset
from then on | x | 580 | Sales peaked in 2005. *From then on*, they fell. | from that point on,from that point onwards,onwards,from then onwards
trap | nowadays, today, now | Task 1 describes the years on the graph, not today.
`;

const TASK2_WORDS = `
# Important | Name a word that means "important". | Exercise is *important*. |
important | x | 20 | Exercise is *important* for children. | importance,very important
necessary | x | 60 | Sleep is *necessary* for good health. | necessity,needed
key | x | 80 | Trust is a *key* part of teamwork.
main | x | 60 | Money is the *main* reason people move to cities. | mainly
serious | x | 90 | Pollution is a *serious* problem.
essential | x | 130 | Clean water is *essential* for life. | essentially
significant | x | 170 | Teachers play a *significant* role in children's lives. | significance
crucial | x | 180 | The first years of school are *crucial*. | crucially
vital | x | 200 | Doctors do *vital* work. | vitally
of great importance | x | 260 | Family is *of great importance* in Thailand. | great importance
major | x | 160 | Cars are a *major* cause of pollution.
critical | x | 300 | Fast action is *critical* in an emergency. | critically
fundamental | x | 380 | Education is a *fundamental* right. | fundamentally
central | x | 400 | Rice is *central* to Thai food.
indispensable | x | 640 | Phones have become *indispensable* at work. | | It means you cannot manage without it.
integral | x | 660 | Sport is an *integral* part of school life. | | Usually "an integral part of".
instrumental | x | 700 | Parents are *instrumental* in a child's success. | | It means helping to make something happen.
pivotal | x | 760 | Technology plays a *pivotal* role in medicine.
paramount | x | 820 | In a hospital, safety is *paramount*. | | It means more important than anything else. Don't add "very".
imperative | x | 840 | It is *imperative* that we protect the forests.
trap | big, very big | "A big problem" is fine in speech, but "big" is about size. Try a word about importance.

# Good for people | Name a word that means "good" or "helpful". | Reading is *good* for children. |
good | x | 20 | Reading is *good* for children. | very good
helpful | x | 40 | Online lessons are *helpful* for busy people. | help
useful | x | 50 | Learning to cook is *useful*. | usefulness
great | x | 40 | Travel is a *great* way to learn. | | !Write "valuable" or "excellent" instead.
positive | x | 90 | Music has a *positive* effect on children. | positively
healthy | x | 100 | Walking to school is a *healthy* habit.
effective | x | 160 | Tests are an *effective* way to check progress. | effectively | It means it works well.
valuable | x | 180 | Part-time jobs give students *valuable* experience.
beneficial | x | 200 | Exercise is *beneficial* for older people. | benefit,benefits,beneficially
worthwhile | x | 340 | Learning a language is *worthwhile*. | worth it | It is worth the time or money.
rewarding | x | 380 | Teaching is a *rewarding* job. | | It makes you feel satisfied.
productive | x | 400 | People are more *productive* after a good night's sleep. | | You get a lot done.
advantageous | x | 460 | Speaking English is *advantageous* when you look for a job. | advantage,advantages
favourable | x | 540 | Working from home has a *favourable* effect on family life. | favorable,favourably
constructive | x | 580 | Good teachers give *constructive* advice. | | It helps someone improve.
enriching | x | 620 | Living abroad is an *enriching* experience.
invaluable | x | 680 | Volunteers do *invaluable* work. | | It means extremely valuable, not "without value".
fruitful | x | 720 | The two countries had a *fruitful* meeting.
conducive to | x | 840 | A quiet room is *conducive to* learning. | conducive | It makes something more likely.

# Bad for people | Name a word that means "bad" or "harmful". | Smoking is *bad* for your health. |
bad | x | 20 | Smoking is *bad* for your health. | very bad
terrible | x | 50 | The storm had *terrible* results. | awful,horrible | !Write "disastrous" or "severe" instead.
dangerous | x | 70 | Driving while tired is *dangerous*. | danger
negative | x | 80 | Social media can have a *negative* effect on teenagers. | negatively
harmful | x | 110 | Plastic is *harmful* to sea animals. | harm,harms
unhealthy | x | 120 | Eating fast food every day is *unhealthy*.
damaging | x | 220 | Long working hours are *damaging* to family life. | damage,damages
severe | x | 280 | The city has *severe* air pollution. | severely
toxic | x | 320 | Factories send *toxic* smoke into the air. | | For poison, or for very unhealthy relationships.
destructive | x | 360 | Forest fires are *destructive*.
undesirable | x | 460 | Noise is an *undesirable* result of tourism.
hazardous | x | 480 | Workers need protection from *hazardous* materials. | | For things that are dangerous to health or safety.
disastrous | x | 440 | Cutting down forests has *disastrous* results. | disastrously
devastating | x | 500 | The flood had a *devastating* effect on farmers.
detrimental | x | 560 | Too much screen time is *detrimental* to sleep. | detrimentally
adverse | x | 600 | Tourism can have *adverse* effects on nature. | adversely | Usually before "effect" or "impact".
counterproductive | x | 760 | Too much homework can be *counterproductive*. | counter productive | It gives the opposite of the result you want.
corrosive | x | 880 | Lies have a *corrosive* effect on trust.
pernicious | x | 940 | Gambling has a *pernicious* influence on some families. | | Harmful in a slow, hidden way. Quite rare.
trap | adversed | The word is "adverse", with no -d.

# Problem | Name a word that means "problem" or "bad side". | Traffic is a *problem* in big cities. |
problem | n | 20 | Traffic is a *problem* in big cities.
bad side | n | 40 | The *bad side* of city life is the noise. | bad point,bad points,bad thing | !Write "disadvantage" or "drawback" instead.
issue | n | 60 | Housing is a serious *issue* for young people.
trouble | n | 80 | Some children have *trouble* with reading.
difficulty | n | 100 | Old people often have *difficulty* using phones.
challenge | n | 120 | Finding a job is a *challenge* for new graduates.
disadvantage | n | 130 | One *disadvantage* of cars is the cost.
concern | n | 200 | Safety is a *concern* for many parents. | worry,worries
crisis | x | 300 | Many cities have a housing *crisis*. | crises | A very serious problem.
threat | n | 320 | Climate change is a *threat* to farmers.
drawback | n | 360 | The main *drawback* of online study is loneliness.
barrier | n | 400 | High fees are a *barrier* to education.
obstacle | n | 420 | Language is an *obstacle* for new immigrants.
burden | n | 460 | School fees are a *burden* for poor families.
downside | n | 380 | The *downside* of working at home is the lack of contact.
dilemma | n | 520 | Parents face a *dilemma*: work more, or stay at home. | | A hard choice between two things.
hurdle | n | 580 | Cost is the first *hurdle* for new businesses.
shortcoming | n | 660 | The plan has one *shortcoming*: it is slow.
pitfall | n | 720 | Debt is a common *pitfall* for students.
stumbling block | n | 780 | Money is the main *stumbling block*.
predicament | n | 820 | Many old people are in the same *predicament*.
impediment | n | 860 | Bad roads are an *impediment* to trade.

# Solve a problem | Name a verb that means doing something about a problem. | The government should *solve* this problem. |
solve | v | 20 | The government should *solve* this problem. | solution,solutions
fix | v | 40 | More buses would *fix* the traffic problem. | | !Write "solve" or "resolve" instead.
deal with | x | 70 | Schools must *deal with* bullying. | deals with,dealt with,dealing with
sort out | v | 90 | The city must *sort out* its rubbish problem. | | !Write "resolve" instead.
get rid of | x | 90 | We should *get rid of* plastic bags. | gets rid of,got rid of,getting rid of | !Write "eliminate" instead.
reduce | v | 120 | Cheaper trains would *reduce* traffic.
handle | v | 180 | Hospitals cannot *handle* so many patients.
tackle | v | 260 | Governments need to *tackle* poverty.
address | v | 300 | New laws could *address* this issue.
overcome | x | 320 | Hard work helps students *overcome* problems. | overcomes,overcame,overcoming
minimise | v | 360 | Recycling can *minimise* waste. | minimize,minimizes,minimized
resolve | v | 380 | The two sides must *resolve* the problem.
eliminate | v | 420 | One law cannot *eliminate* crime.
combat | v | 460 | The city uses cameras to *combat* crime.
ease | v | 480 | A new road would *ease* the traffic.
relieve | v | 520 | Exercise helps people *relieve* stress.
eradicate | v | 640 | Vaccines helped to *eradicate* smallpox. | | It means removing something completely.
alleviate | v | 700 | Free meals can *alleviate* hunger. | | It makes a problem less serious. It does not end it.
mitigate | v | 760 | Trees can *mitigate* the effects of heat. | | It makes the effects less serious.
remedy | v | 740 | Better training would *remedy* this problem.
rectify | v | 860 | The company promised to *rectify* its mistakes.
ameliorate | v | 960 | New homes would *ameliorate* living conditions.

# Cause | Name a verb that means making something happen. | Cars *cause* pollution. |
cause | v | 20 | Cars *cause* pollution.
make | x | 40 | Stress can *make* people ill. | makes,made,making
lead to | x | 60 | Eating too much sugar can *lead to* health problems. | leads to,led to,leading to,lead,leads,led
result in | v | 110 | Poor planning *results in* traffic. | | X results in Y: the cause comes first.
create | v | 120 | New factories *create* jobs.
bring | x | 100 | Tourism *brings* money to small towns. | brings,brought,bringing
produce | v | 220 | Aeroplanes *produce* a lot of pollution.
bring about | x | 320 | The internet *brought about* big changes. | brings about,brought about,bringing about
contribute to | v | 280 | Fast food *contributes to* weight problems. | contribute | It is one cause among others.
trigger | v | 440 | High prices can *trigger* protests. | | It starts something suddenly.
generate | v | 460 | Tourism *generates* money for local people.
responsible for | x | 380 | Humans are *responsible for* climate change. | be responsible for
give rise to | x | 580 | Cheap flights *gave rise to* mass tourism. | gives rise to,gave rise to,given rise to,giving rise to
fuel | v | 640 | Social media can *fuel* fear. | | It makes something stronger or worse.
provoke | v | 600 | The new law *provoked* anger.
spark | v | 620 | The film *sparked* a discussion about poverty.
induce | v | 780 | Loud music can *induce* stress.
breed | x | 840 | Poverty can *breed* crime. | breeds,bred,breeding
precipitate | v | 900 | The bank's failure *precipitated* a crisis.
engender | v | 940 | Teamwork *engenders* trust.
trap | stem from, stems from, result from, results from, come from, comes from | This points the other way: the result comes first. Pollution results from cars.

# Because | Name a word or phrase that introduces a reason. | People move *because* cities have more jobs. |
because | x | 20 | People move *because* cities have more jobs.
because of | x | 50 | Many people are ill *because of* pollution. | | Use a noun after it, not a full sentence.
as | x | 90 | Many people take the train, *as* it is cheap.
since | x | 110 | *Since* houses are expensive, many people rent.
due to | x | 100 | Many shops closed *due to* high rents. | | Use a noun after it.
as a result of | x | 170 | *As a result of* the internet, people read fewer newspapers. | a result of,as a consequence of | Don't confuse it with "as a result", which introduces a result.
thanks to | x | 190 | *Thanks to* new medicine, people live longer. | | Usually for a good result.
the reason is | x | 140 | People eat badly. *The reason is* a lack of time. | the reason for this is,one reason is,the main reason is,this is because
owing to | x | 420 | *Owing to* the bad weather, the match was cancelled.
given that | x | 520 | *Given that* fees are high, students need loans. | given
on account of | x | 680 | Some people move *on account of* the noise.
in light of | x | 700 | *In light of* these facts, the law should change. | in the light of
in view of | x | 740 | *In view of* the cost, the plan should stop.
on the grounds that | x | 760 | Some people refuse meat *on the grounds that* it is cruel. | on the grounds of
attributable to | x | 820 | Many deaths are *attributable to* smoking. | attributed to
by virtue of | x | 900 | Some people succeed *by virtue of* hard work.
inasmuch as | x | 960 | The plan is good *inasmuch as* it creates jobs. | in as much as | Very formal and rare.
trap | so, therefore, thus, hence, as a result, consequently | That introduces a result. Here you need a reason.

# So | Name a word or phrase that introduces a result. | Cars are cheap, *so* more people drive. |
so | x | 20 | Cars are cheap, *so* more people drive.
therefore | x | 60 | Rents are high. *Therefore*, many people live with their parents.
as a result | x | 80 | The factory closed. *As a result*, 300 people lost their jobs. | the result is,resulting in
because of this | x | 110 | Fees are high. *Because of this*, many students work. | due to this
that is why | x | 100 | Buses are slow. *That is why* people drive. | this is why,thats why | !Write "for this reason" instead.
thus | x | 180 | Trees clean the air and *thus* improve our health.
for this reason | x | 200 | Children copy their parents. *For this reason*, parents should read more. | for that reason,for these reasons
consequently | x | 280 | Fewer people smoke. *Consequently*, fewer people get cancer. | consequent
as a consequence | x | 300 | The river is dirty. *As a consequence*, the fish are dying. | in consequence
hence | x | 360 | Land is limited, *hence* the high prices. | | A noun often follows it.
this means that | x | 160 | Many jobs are online. *This means that* people can live anywhere. | which means that,this means
thereby | x | 620 | People cycle to work, *thereby* saving money. | | Use an -ing verb after it.
accordingly | x | 680 | The population is growing. *Accordingly*, we need more homes.
it follows that | x | 780 | Everyone uses roads. *It follows that* everyone should pay for them.
ergo | x | 900 | More cars, *ergo* more pollution. | | !Old-fashioned. "Hence" is safer.
trap | because, since, as, due to, because of | That introduces a reason. Here you need a result.

# Also | Name a word or phrase that adds another idea. | Cycling is cheap. It is *also* healthy. |
also | x | 20 | Cycling is cheap. It is *also* healthy.
and | x | 20 | Cycling is cheap *and* healthy.
too | x | 40 | Teachers need support *too*.
as well | x | 60 | Parents have a role *as well*. | as well as
in addition | x | 70 | Trains are fast. *In addition*, they are clean. | in addition to,in addition to this
another | x | 80 | *Another* reason is the cost. | another reason,another point
moreover | x | 120 | Travel is fun. *Moreover*, it teaches us about other cultures.
furthermore | x | 130 | Exercise helps the body. *Furthermore*, it reduces stress.
besides | x | 190 | *Besides* the cost, there is the problem of time. | besides this
additionally | x | 200 | Parks look nice. *Additionally*, they clean the air. | additional
plus | x | 100 | Buses are cheap. *Plus*, they are safe. | | !Write "in addition" instead.
not only but also | x | 380 | Sport is *not only* fun *but also* healthy. | not only,but also
what is more | x | 420 | Uniforms are cheap. *What is more*, they save time. | whats more
on top of this | x | 440 | Rent is high. *On top of this*, food is expensive. | on top of that | !Fairly casual. "In addition" is safer.
alongside | x | 480 | Students need practical skills *alongside* theory. | along with
likewise | x | 560 | Schools should teach health. *Likewise*, parents should cook good food.
equally | x | 540 | Teachers are important. *Equally*, parents must help. | equally important
coupled with | x | 700 | High rents, *coupled with* low wages, cause stress.
in the same vein | x | 840 | Some cities ban cars. *In the same vein*, others charge drivers. | in a similar vein
by the same token | x | 880 | Adults need rest. *By the same token*, so do children.

# However | Name a word or phrase that introduces an opposite idea. | Cars are useful, *but* they are expensive. |
but | x | 20 | Cars are useful, *but* they are expensive.
however | x | 40 | Tourism brings money. *However*, it damages beaches.
although | x | 80 | *Although* phones are useful, they waste time. | though
on the other hand | x | 90 | City life is fun. *On the other hand*, it is stressful.
even though | x | 120 | People smoke *even though* it is harmful. | even if
while | x | 100 | *While* some people like cities, others prefer villages. | whilst
despite | x | 170 | *Despite* the cost, many people study abroad. | despite this,despite the fact that | Use a noun after it, not a full sentence.
in spite of | x | 240 | *In spite of* the danger, people drive fast. | in spite of this
whereas | x | 200 | Young people like change, *whereas* older people prefer routine.
yet | x | 260 | Exercise is free, *yet* few people do it.
in contrast | x | 280 | Cities are busy. *In contrast*, villages are quiet. | by contrast
nevertheless | x | 340 | The plan is expensive. *Nevertheless*, it is necessary.
nonetheless | x | 440 | Exams are stressful. *Nonetheless*, schools need them. | none the less
still | x | 300 | Some jobs will disappear. *Still*, new ones will appear.
having said that | x | 500 | I support uniforms. *Having said that*, they cost money. | that said,that being said
conversely | x | 580 | Rich people can move. *Conversely*, poor people have no choice.
even so | x | 540 | Flying is safe. *Even so*, many people are afraid of it.
admittedly | x | 660 | *Admittedly*, this plan is not cheap.
albeit | x | 820 | The change is good, *albeit* slow.
notwithstanding | x | 900 | *Notwithstanding* the cost, the plan is a good one.
trap | on the contrary | "On the contrary" says a statement is false. Use "on the other hand" for another side.

# In my opinion | Name a way to introduce your own opinion. | *I think* children need more sport. |
I think | x | 20 | *I think* children need more sport. | think
I believe | x | 40 | *I believe* education should be free. | believe
in my opinion | x | 40 | *In my opinion*, exams are necessary. | my opinion is
I feel | x | 80 | *I feel* that children have too much homework. | feel | "I believe" is stronger.
I agree | x | 80 | *I agree* that cars should pay more. | agree,i disagree,disagree
in my view | x | 140 | *In my view*, museums should be free. | my view is
personally | x | 150 | *Personally*, I prefer to live in a small town.
from my point of view | x | 180 | *From my point of view*, both sides are right.
I strongly believe | x | 200 | *I strongly believe* that parents should set rules. | i firmly believe,i truly believe,i strongly agree
from my perspective | x | 280 | *From my perspective*, the benefits are clear. | in my perspective
I would argue | x | 380 | *I would argue* that art is as useful as maths. | i argue
it seems to me | x | 440 | *It seems to me* that people work too much.
I am convinced | x | 460 | *I am convinced* that this law will help. | im convinced,convinced
as far as I am concerned | x | 520 | *As far as I am concerned*, health comes first. | as far as im concerned
I am of the opinion | x | 580 | *I am of the opinion* that zoos should close. | im of the opinion,i am of the view
I hold the view | x | 680 | *I hold the view* that talent can be taught. | i take the view
to my mind | x | 740 | *To my mind*, this is the wrong solution.
I maintain | x | 780 | *I maintain* that books are better than films. | maintain
I contend | x | 880 | *I contend* that wealth does not bring happiness. | contend
trap | according to me | "According to" is for other people's words. Say "in my opinion".
trap | in my point of view, on my point of view | Mix-up: say "from my point of view" or "in my view".
trap | i am agree, im agree | "Agree" is a verb. Say "I agree".
trap | in my mind, for me | Close. There is a similar phrase with "opinion" or "view".

# Other people's opinions | Name a way to introduce what other people think. | *Some people say* that exams are unfair. |
some people say | x | 20 | *Some people say* that exams are unfair. | people say,say,many people say
some people think | x | 30 | *Some people think* that zoos are cruel. | people think,many people think
many people believe | x | 50 | *Many people believe* that money brings happiness. | people believe,some people believe,some believe
others think | x | 80 | *Others think* that zoos protect animals. | others say,others believe
argue | v | 160 | Some people *argue* that art is a waste of money. | some people argue,some argue,others argue,it is argued
claim | v | 240 | Companies *claim* that their products are safe. | some people claim | It often means you are not sure it is true.
according to | x | 180 | *According to* doctors, people sleep too little.
suggest | v | 260 | Studies *suggest* that music helps memory. | some people suggest
it is often said | x | 340 | *It is often said* that travel makes us wiser. | it is said
point out | v | 380 | Teachers *point out* that classes are too big. | | Use it for facts.
supporters | x | 400 | *Supporters* of this idea say it saves money. | supporter
critics | x | 420 | *Critics* say that the plan is too expensive. | critic
opponents | x | 480 | *Opponents* of zoos say that animals need space. | opponent
it is widely believed | x | 500 | *It is widely believed* that breakfast is important. | it is believed,it is commonly believed,it is generally believed
advocates | x | 640 | *Advocates* of free education say it helps everyone. | advocate,advocated
assert | v | 680 | Some experts *assert* that robots will take our jobs. | assertion
proponents | x | 760 | *Proponents* of the law say it will save lives. | proponent
contend | v | 820 | Some writers *contend* that books will disappear.
school of thought | x | 860 | One *school of thought* is that children need strict rules. | schools of thought
detractors | x | 920 | *Detractors* say that the plan will fail. | detractor
trap | in my opinion, i think, i believe | That is your own opinion. Here you need other people's.

# Make something better | Name a verb that means making something better. | Schools should *improve* their food. |
improve | v | 20 | Schools should *improve* their food. | improvement
make better | x | 20 | Good teachers *make* schools *better*. | make it better,better,make something better | !Write "improve" instead.
help | v | 40 | Parks *help* people to stay healthy.
develop | v | 90 | Group work *develops* social skills. | development
increase | v | 70 | Reading *increases* children's knowledge.
raise | v | 160 | Better training can *raise* standards.
support | v | 140 | The government should *support* small shops.
boost | v | 240 | Sport can *boost* children's confidence.
strengthen | v | 300 | Eating together *strengthens* family ties.
enhance | v | 320 | Music can *enhance* memory.
promote | v | 340 | Schools should *promote* healthy eating.
upgrade | v | 380 | The city needs to *upgrade* its trains.
reform | v | 500 | The government should *reform* the exam system. | | It means changing a system to improve it.
enrich | v | 540 | Travel can *enrich* our lives.
foster | v | 600 | Team games *foster* friendship. | | It helps something good to grow.
elevate | v | 660 | Good design can *elevate* a city.
refine | v | 680 | Writers *refine* their work many times. | | Small changes to something already good.
nurture | v | 700 | Good schools *nurture* talent.
cultivate | v | 740 | Reading *cultivates* imagination.
bolster | v | 860 | New factories would *bolster* the economy.

# Stop or limit | Name a verb that means stopping or limiting something. | We should *stop* cars entering the centre. |
stop | vv | 20 | We should *stop* cars entering the centre.
ban | vv | 60 | Some countries *ban* smoking in restaurants.
limit | v | 90 | Parents should *limit* screen time. | limitation
prevent | v | 100 | Good lighting *prevents* crime. | prevention
control | vv | 120 | Governments should *control* the price of medicine.
cut down on | x | 140 | We must *cut down on* plastic. | cut down,cuts down on,cutting down on,cut
block | v | 180 | Some schools *block* social media.
not allow | x | 60 | Schools should *not allow* phones in class. | dont allow,do not allow | "Ban" or "prohibit" is shorter.
restrict | v | 280 | The city should *restrict* parking. | restriction,restrictions
discourage | v | 320 | High prices *discourage* people from smoking.
forbid | x | 340 | Many schools *forbid* mobile phones. | forbids,forbade,forbidden,forbidding
prohibit | v | 380 | The law *prohibits* the sale of alcohol to children. | prohibition
regulate | v | 460 | Governments should *regulate* advertising. | regulation,regulations | It means controlling something with rules.
crack down on | v | 580 | Police should *crack down on* dangerous driving. | crack down
deter | vv | 600 | Cameras *deter* thieves. | deterrent
outlaw | v | 640 | Many countries have *outlawed* plastic bags.
curb | v | 660 | Higher taxes could *curb* pollution.
hinder | v | 680 | Noise *hinders* learning. | | It makes something difficult. It does not stop it.
suppress | v | 760 | Some governments *suppress* free speech. | | Usually negative.
rein in | v | 860 | Families need to *rein in* their spending.
curtail | v | 900 | New rules would *curtail* tourism.
proscribe | v | 970 | The law *proscribes* certain drugs. | | Very rare. Don't mix it up with "prescribe".

# Many | Name a word or phrase that means "many" or "a lot of". | *Many* people work at home. |
many | x | 20 | *Many* people work at home. | so many
a lot of | x | 20 | *A lot of* students have jobs. | a lot,lots of,lots | !Write "many" or "a large number of" instead.
much | x | 40 | We waste too *much* water. | | For things you cannot count.
several | x | 90 | There are *several* reasons for this.
various | x | 120 | *Various* groups support this idea.
plenty of | x | 130 | There are *plenty of* jobs in the city. | plenty
a large number of | x | 160 | *A large number of* people live alone. | large number,a great number of,large numbers of,a number of | For things you can count.
a variety of | x | 220 | Cities offer *a variety of* jobs. | variety,a wide variety of
numerous | x | 240 | Exercise has *numerous* benefits.
the majority of | x | 200 | *The majority of* people own a phone. | majority,most | More than half.
a wide range of | x | 260 | Schools teach *a wide range of* subjects. | a range of,wide range
a great deal of | x | 320 | Children need *a great deal of* sleep. | a good deal of,a large amount of | For things you cannot count.
countless | x | 420 | There are *countless* ways to learn a language.
considerable | x | 460 | This plan needs *considerable* money.
a substantial number of | x | 500 | *A substantial number of* people cannot read. | substantial,a significant number of,a considerable number of
abundant | x | 620 | Information is *abundant* on the internet. | an abundance of,abundance
an array of | x | 660 | Shops sell *an array of* products. | a vast array of,a wide array of
ample | x | 700 | There is *ample* evidence that sleep helps memory. | | It means more than enough.
a host of | x | 760 | City life brings *a host of* problems. | a whole host of
a multitude of | x | 800 | There are *a multitude of* reasons for this. | multitudes of
a plethora of | x | 860 | The internet offers *a plethora of* free courses. | | Popular in essays, so use it once at most.
myriad | x | 900 | Technology has *myriad* uses. | a myriad of,myriads of
innumerable | x | 880 | The war caused *innumerable* problems.
trap | several of, much people | Check the grammar: "several people", "many people", "a lot of people".

# People | Name another word for "people" in general. | *People* need clean air. |
people | x | 20 | *People* need clean air.
everyone | x | 40 | *Everyone* needs a home. | everybody,all people
humans | x | 70 | *Humans* have damaged nature. | human,human beings,human being
adults | x | 80 | *Adults* should be good role models. | adult
society | x | 110 | Crime affects the whole of *society*. | societies
citizens | x | 130 | *Citizens* should vote. | citizen
the public | x | 160 | *The public* should pay less for trains. | public
individuals | x | 180 | *Individuals* can help by using less water. | individual
the community | x | 170 | A park is good for *the community*. | community,communities
the population | x | 220 | Most of *the population* lives in cities. | population
residents | x | 260 | *Residents* complain about the noise. | resident | The people who live in a place.
members of the public | x | 400 | *Members of the public* can use the library. | members of society,members of the community
humanity | x | 420 | Climate change is a danger to all *humanity*. | mankind,humankind
the general public | x | 320 | *The general public* supports the new law. | general public
locals | x | 300 | Tourism creates jobs for *locals*. | local,local people | The people from that area.
inhabitants | x | 480 | The town has 5,000 *inhabitants*. | inhabitant
the masses | x | 660 | Television brought news to *the masses*. | masses | Ordinary people in large numbers. It can sound rude.
the populace | x | 860 | Most of *the populace* supports the change. | populace
the citizenry | x | 930 | A good school system creates an educated *citizenry*. | citizenry
trap | peoples, persons | Say "people". "Peoples" means different nations.

# In conclusion | Name a way to start your last paragraph. | *In conclusion*, schools need more money. |
in conclusion | x | 20 | *In conclusion*, schools need more money. | conclusion
to conclude | x | 50 | *To conclude*, both sides have good points. | conclude
to sum up | x | 80 | *To sum up*, exams have more benefits than problems. | sum up,summing up
overall | x | 100 | *Overall*, the advantages are greater.
in summary | x | 110 | *In summary*, cities need better buses.
to summarise | x | 160 | *To summarise*, tourism helps poor countries. | to summarize,summarise,summarize
all in all | x | 260 | *All in all*, technology makes life easier.
in short | x | 280 | *In short*, prevention is better than cure.
in a nutshell | x | 300 | *In a nutshell*, we need fewer cars. | | !Good in Speaking, too casual for Task 2.
in brief | x | 400 | *In brief*, parents and schools must work together.
all things considered | x | 480 | *All things considered*, city life is better. | all things being considered
taking everything into account | x | 520 | *Taking everything into account*, I support the plan. | taking everything into consideration,taking all this into account,taking this into account
ultimately | x | 460 | *Ultimately*, the choice belongs to parents.
on balance | x | 580 | *On balance*, the benefits are greater than the costs. | | Good after you discuss both sides.
having considered both sides | x | 700 | *Having considered both sides*, I support the ban. | having looked at both sides,after considering both sides,having discussed both sides
by way of conclusion | x | 840 | *By way of conclusion*, I would repeat my main point.
in the final analysis | x | 860 | *In the final analysis*, health matters more than money. | in the last analysis
trap | in the end, at the end, finally, lastly, at last | That is about time or the last item in a list. It doesn't sum up an essay.
trap | last but not least | That adds one more point. It doesn't sum up an essay.

# For example | Name a word or phrase that introduces an example. | Some jobs, *for example* teaching, are stressful. |
for example | x | 20 | Some jobs, *for example* teaching, are stressful. | example
such as | x | 40 | Big cities *such as* Bangkok are crowded.
for instance | x | 50 | Many animals, *for instance* tigers, are in danger. | instance
like | x | 40 | Sports *like* football are good for children. | | !Write "such as" instead.
e.g. | x | 50 | Eat more fruit, *e.g.* apples. | eg | !Write "for example" in full in an essay.
including | x | 110 | Many countries, *including* Japan, have old populations. | include,includes
as an example | x | 150 | Take Japan *as an example*. | an example is,an example of this is,one example is,a good example is,another example is
especially | x | 170 | Many people, *especially* teenagers, sleep too little.
in particular | x | 240 | Young people, *in particular*, use social media. | particularly
to illustrate | x | 400 | *To illustrate*, one plastic bag can last 500 years. | illustrate
take | x | 360 | *Take* Singapore: its streets are very clean. | take the example of,take the case of,consider
as shown by | x | 440 | Laws can work, *as shown by* the smoking ban. | as shown in,this is shown by,as seen in,as can be seen in
in the case of | x | 480 | *In the case of* Japan, trains are fast and clean. | the case of
namely | x | 560 | Two groups need help, *namely* children and old people. | | It gives the full list, not just some examples.
a prime example | x | 620 | Venice is *a prime example* of too much tourism. | prime example,a classic example
a case in point | x | 760 | Phones waste time. Social media is *a case in point*. | case in point
to name but a few | x | 740 | Sport builds strength, skill and confidence, *to name but a few*. | to name a few | Put it at the end of a list.
as evidenced by | x | 820 | People care about nature, *as evidenced by* the protests. | evidenced by
exemplified by | x | 860 | Good design is *exemplified by* this station. | exemplify,exemplifies
by way of illustration | x | 920 | *By way of illustration*, consider the price of bread.
`;
