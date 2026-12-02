---
title: "stUSDS reopens on a $103 million SKY sale, and Sky's foundation is now the pool's largest borrower"
date: "2026-12-02T15:20:00.000Z"
updated: "2026-12-02T15:20:00.000Z"
excerpt: "Galaxy's $103M SKY purchase reopened Sky's stUSDS pool. On-chain, the Sky Frontier Foundation now owes $40.5M, 45% of what the pool has lent, and one new delegate holds 34% of the SKY in governance. What the sale repaid, what it cost, and who holds the exit now."
feature_image: "/content/images/2026/12/sky-stusds-hero.jpg"
feature_image_caption: "The pool pays out again. stUSDS showed $122 million available to withdraw on December 2, after a $103 million SKY sale repaid its largest borrower."
topics: ["sky","usds","Research"]
internal_tags: ["#sky","#usds","#sagix-apothecary"]
---

*A Galaxy-led group bought about 14% of SKY from Sky's co-founder at roughly a third below market, and stUSDS withdrawals reopened. The sale also left a third of the governance vote with one new delegate, and the Sky Frontier Foundation as the borrower behind almost half of what the pool still has lent.*

---

## The sale and what it repaid

stUSDS, the Sky pool that funds borrowing against staked SKY, is paying out again after a Galaxy Digital-led investor group agreed on November 30 to buy SKY from Calteram Holding ApS, a company ultimately owned by Sky co-founder Rune Christensen. **The group is paying about $103 million for about 3.227 billion SKY, roughly 14% of supply** [1]. **About $69 million of the price repaid Calteram's stUSDS borrowing, the largest position in the pool at about 47% of its lending, and about $34 million repaid in full a secured loan the Sky Frontier Foundation (SFF) had made to Calteram** [1].

Holders had reported being unable to withdraw since mid-November [2], and on November 27 the pool showed no withdrawable liquidity at 99.99% utilization [3]. **On December 2 it showed $122.0 million available to withdraw, utilization of 42.45% and a supply rate of 40.03%** [3]. USDS and sUSDS, the stablecoin and its savings token, are separate products and were not affected, according to SFF [1].

<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="https://insights.skyeco.com/insights/sky-frontier-foundation-announces-sky-token-sale-to-galaxy-digital"><div class="kg-bookmark-content"><div class="kg-bookmark-title">Sky Frontier Foundation Announces Galaxy Digital-Led Investor Group Has Signed Agreement to Acquire ~3.2 Billion SKY Tokens to Enable Repayment of Largest stUSDS Borrowing Position</div><div class="kg-bookmark-description">Part of the ~$103 million purchase price will repay the majority of the largest borrowing position in Sky’s stUSDS pool, held by Rune Christensen’s Calteram.</div><div class="kg-bookmark-metadata"><img class="kg-bookmark-icon" src="https://static.ghost.org/v5.0.0/images/link-icon.svg" alt=""><span class="kg-bookmark-author">Sky Ecosystem Insights</span><span class="kg-bookmark-publisher">Sky Frontier Foundation</span></div></div></a></figure>

In September, Sagix [described stUSDS](https://www.sagix.io/sky-two-engines/) as a book of loans secured by SKY, circular at the margin, with the risk of a SKY drawdown kept inside the pool by design [4]. November tested both halves of that description. The containment held. The circularity had two large borrowers behind it, one owned by the co-founder and one run by the foundation on whose board he sits.

## How the pool stopped paying out

stUSDS takes USDS from suppliers and lends it to holders of staked SKY; suppliers earn the borrow rate on the share that is lent and can withdraw only from the share that is not [3][4]. When utilization nears 100%, a keeper raises the rate to draw repayments in. BA Labs, the firm that recommends stUSDS rate parameters to Sky governance, sped that keeper up as the pool filled, and **by November 23 both the borrow and supply rates were at their 50% maximum** [5].

A higher rate brings repayment only if borrowers can raise USDS, and these borrowers were few and large. Before the sale, Calteram's position was about 47% of the pool's lending [1], and SFF's own vault, discussed below, about a quarter [3][6]. To repay at that size a borrower has to sell SKY or find someone to buy it. **SKY fell from $0.0503 on November 19 to $0.0405 on November 24, about 20%, on CoinGecko's daily prices** [7].

The lender's usual remedy, auctioning the collateral, was not available. **The liquidation auction contract for SKY-backed loans is set to its highest stop level, which blocks auctions entirely** [6]. Forum participants say automatic liquidation of SKY-backed loans was switched off in 2025 with manual liquidation of unhealthy positions promised in its place [2]. Sagix did not find the governance record of that change, and the claim is theirs.

Christensen dismissed the headlines as overblown on November 19 [8]. The same day Sky's Core Council ordered a one-off extra SKY buyback of 750,000 USDS a day for seven days, which reached its 5.25 million USDS total on November 27 [9][5]. On November 23 Christensen said he had repaid 3 million USDS, still owed about 77 million and was exploring a sale of SKY to institutional investors [8]. The repayment barely registered. Martin Köppelmann of Gnosis wrote on the forum that it set off at least $60,000 of payments to block builders from bots racing to capture it [10]. Holders who would not wait sold on Curve, at discounts reported between about 22% and 8% in late November [11].

On November 25 the Core Facilitator declared an out-of-schedule executive vote to move 25 million USDS of Genesis Capital, already earmarked for SFF, to the foundation "to pay down debt" [10]. **On December 2 that spell had 1.31 billion SKY of support, about 3.59 billion short of passing, with expiry on December 26** [12].

## The price of the exit

Settlement ran in tranches, each executed atomically with flash loans so that every step completed or the whole tranche reverted [1]. On-chain, the buyers' eight wallets locked **3,226,688,662 SKY in Sky's staking engine on November 30** [13]. At $103 million that is **$0.0319 per SKY** [1][13], the figure a forum reviewer reported for each of the five settlement transactions [14].

How far below market depends on which hour is used, and SFF's release states no price at all [1]. CoinDesk put the discount at 35% against a $0.049 price [15]. Cointelegraph put it at 36% against $0.0497 at 20:38 UTC on November 30 [16]. Against CoinGecko's daily price at the start of that day, $0.0469, it is 32% [7]. All three land at about a third.

The buyers cannot sell until August 31, 2027; the SKY then unlocks in six equal monthly installments to February 1, 2028 [1]. Galaxy agreed to keep the SKY staked and delegated until it unlocks [1]. The release makes no commitment beyond that date.

About 351 million SKY stays in Calteram's position [1], and on-chain the vault holding 351.5 million SKY still owes $5.57 million [6]. Christensen wrote that evening that he had paid down 69 million of stUSDS debt, and apologised to holders [8]. SFF says Christensen, one of its directors, took no part in its decisions on the agreement [1]. The release is SFF's own, and SFF was a party to the deal as the lender being repaid.

## Who still owes the pool

**On December 2 the pool had 27 open loans totalling $90.03 million of USDS** [6], which matches its 42.45% utilization of $212.0 million in deposits [3]. **The largest is SFF's treasury vault: 2,714,074,035 SKY locked against $40.51 million of debt, 45.0% of everything stUSDS has lent** [6]. The next largest owes $11.2 million. Seven vaults account for about 95% of the debt [6].

<figure class="kg-card kg-image-card kg-card-hascaption"><img src="/content/images/2026/12/sky-stusds-vessels.jpg" class="kg-image" alt="A row of small glass cylinders holding a little water, with one much larger cylinder in the middle filled almost to the top" loading="lazy" width="1600" height="1066" srcset="/content/images/size/w600/2026/12/sky-stusds-vessels.jpg 600w, /content/images/size/w1000/2026/12/sky-stusds-vessels.jpg 1000w, /content/images/2026/12/sky-stusds-vessels.jpg 1600w" sizes="(min-width: 720px) 720px"><figcaption>One vault, 45% of the book. The Sky Frontier Foundation owes $40.51 million of the $90.03 million stUSDS has lent (Ethereum mainnet, December 2). Illustrative.</figcaption></figure>

SFF discloses the borrowing. Its Q2 and Q3 report says it borrows USDS against its SKY "to fund operations without unwinding any part of the endowment", with $37.1 million outstanding at the end of September, unchanged since March [17]. The SKY in the vault matches the report's staked figure to the token [6][17], and the gap between $37.1 million and $40.51 million is consistent with accrued interest. **At the current SKY-backed borrow rate of about 47%, the vault accrues roughly $19 million of interest a year** [6], against operating spending of $9.1 million in the third quarter [17]. At December 2 prices the collateral is worth about three times the debt [7][6].

The foundation sat on both sides of the SKY credit market. It borrowed from the stUSDS pool against its own SKY, and it lent to Calteram against Calteram's SKY, through the related-party facility its report describes at 15% interest [1][17]. The stalled 25 million USDS spell was meant to pay down SFF's debt [10], and the vault is the only borrowing SFF has disclosed [17].

Every borrower pays the same rate, so about 45% of the borrow interest that funds stUSDS comes from the foundation. No new borrower can dilute that share. On November 30 BA Labs recommended setting the debt ceiling to zero, "temporarily closing SKY-backed borrowing through stUSDS to new debt", and on December 1 recommended keeping it there [5]; on-chain the ceiling is zero [6]. With borrowing closed, the loan book can only shrink.

## A third of the vote behind one delegate

The buyers delegated all of their SKY to a single new vote delegate contract, created at 15:31 UTC on November 30 [6][13], and another 16.1 million SKY joined it on December 1 [13]. **It now holds 3.24 billion SKY, 34.2% of all SKY deposited in Sky's governance contract** [6]. Sky's governance portal lists its operator as a shadow delegate, with no public profile [18].

Its only vote supports the November 19 executive spell, which has already executed and now carries 8.08 billion SKY against 4.90 billion for the current hat, the spell that holds governance authority [6]. Leaving weight on an executed spell is a defensive habit in this system: Spark's governance notes that staked, delegated SKY protects the active executive against a governance attack [19]. The arithmetic cuts both ways. Without this delegate, a new executive would need about 79% of the remaining deposited SKY to overtake the current hat [6].

<figure class="kg-card kg-image-card kg-card-hascaption"><img src="/content/images/2026/12/sky-stusds-dial.jpg" class="kg-image" alt="A circular glass dial with about a third of its segments glowing violet" loading="lazy" width="1600" height="1066" srcset="/content/images/size/w600/2026/12/sky-stusds-dial.jpg 600w, /content/images/size/w1000/2026/12/sky-stusds-dial.jpg 1000w, /content/images/2026/12/sky-stusds-dial.jpg 1600w" sizes="(min-width: 720px) 720px"><figcaption>One delegate, a third of the vote. 3.24 billion SKY, 34.2% of all SKY deposited in Sky's governance contract, sits behind a delegate created on November 30. Illustrative.</figcaption></figure>

Who runs the delegate is not public. A forum reviewer asked SFF and Galaxy who operates it, whether its votes and reasoning will be published, and whether the sale agreement sets voting conditions during the lock-up; there was no answer on the thread by December 2 [14]. Galaxy's staking and delegation commitment ends when the SKY unlocks [1].

Part of the block is already being resold inside the Sky ecosystem. On November 29 Spark Assets Foundation agreed to buy 5 million USD of SKY forward from Galaxy at the same price per SKY as the other investors, delivered in six monthly installments from September 1, 2027 [19]. On November 27 Cedar Grove Ltd, a Grove subsidiary, agreed to buy 5.25 million USD on the same schedule, 5 million from the Grove SubProxy and 250,000 from the Osero Foundation [20]. **Together about $10.25 million, roughly a tenth of the purchase price, would come from the treasuries of three Sky Prime Agents** [19][20]. Both purchases depend on the December 3 executive vote, and until delivery Galaxy owns the SKY and controls its vote [19][20]. Grove's transfer leaves its SubProxy 1.23 million USDS below its Genesis Capital, which BA Labs approved from a financial risk perspective only [5]. Galaxy is not a new counterparty for Grove: the two structured a $500 million warehouse facility earlier this year [1], and Grove bought notes in a Galaxy CLO in December 2025 [20]. Both proposals were written by the buyers.

<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="https://forum.skyeco.com/t/saep-26-strategic-investment-in-sky-tokens/28542"><div class="kg-bookmark-content"><div class="kg-bookmark-title">SAEP-26: Strategic investment in SKY tokens</div><div class="kg-bookmark-description">Spark Assets Foundation proposes a forward purchase of SKY from Galaxy for 5 million USDS, delivered in six monthly installments from September 2027.</div><div class="kg-bookmark-metadata"><img class="kg-bookmark-icon" src="https://static.ghost.org/v5.0.0/images/link-icon.svg" alt=""><span class="kg-bookmark-author">Sky Forum</span><span class="kg-bookmark-publisher">Phoenix Labs</span></div></div></a></figure>

## The argument on the forum

stUSDS holders on the forum argued that the borrowers were solvent, holding more than enough SKY to repay, so the problem was liquidity rather than loss; that governance had promised manual liquidation; and that any fix should be paid for by borrowers, not by sUSDS holders [2]. Several disclosed large stUSDS positions. Others answered that Sky disclosed the liquidity and credit risk of stUSDS, and that the higher yield was the payment for carrying it [2].

Both readings hold. The risk was on the label. Its particular shape, two related borrowers holding about 72% of the book with liquidations off, was visible on-chain to anyone who checked [1][6]. The fix, when it came, was neither protocol money nor liquidation but a private sale at about a third below market, which repaid the foundation's loan in full and most, not all, of the stUSDS borrowing [1][6].

## What the structure shows

A pool that lends against the protocol's own token pays its lenders out of that token's market. When the borrowers are few and close to the protocol, the lenders' exit depends on those borrowers finding a buyer, and a rate, however high, cannot produce one. The 50% rate in November was the price of that dependency.

For portfolio construction the lesson is structural. A dollar deposit funded by loans against a governance token carries the token's liquidity, its holder concentration and its governance, whatever the denomination says. Concentration among borrowers is a lender's risk that a collateral ratio does not show: the book did not need to be insolvent to freeze, only to have borrowers who could not sell. Sagix's [four-layer liquidity framework](https://www.sagix.io/our-layer-framework/) starts with two questions: is there enough market depth to absorb an exit, and is there a lender of last resort when confidence breaks? For stUSDS lenders the depth that mattered was in SKY, not in the pool, and the backstop, when it came, was a private buyer at about a third below market. Diversification across issuers, survival over optimization and no leverage are the same principles stated in advance.

What remains is a loan book of 27 positions that can only shrink, a foundation that owes 45% of it, and a delegate with a third of the vote whose operator has not been named.

<!-- signup -->

---

## Further reading

<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="/sky-two-engines/"><div class="kg-bookmark-content"><div class="kg-bookmark-title">Sky Protocol: two engines, three rate worlds, and a reserve that is finally growing</div><div class="kg-bookmark-description">Sky Protocol has five surplus quarters, a live Stage 2 buyback, and $82.40M of reserves growing at half of every month's surplus. What USDS earns at a 12%, 1% and unchanged Fed, and why the free float, not supply, decides the token.</div><div class="kg-bookmark-metadata"><img class="kg-bookmark-icon" src="/content/images/icon/IMG_6106-8acfd65a-0b9c-46b3-9549-249e9353a604.JPG" alt=""><span class="kg-bookmark-author">Sagix</span></div></div><div class="kg-bookmark-thumbnail"><img src="/content/images/2026/09/W0Ale.jpg" alt=""></div></a></figure>

<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="/sky/"><div class="kg-bookmark-content"><div class="kg-bookmark-title">Sky: what MakerDAO became</div><div class="kg-bookmark-description">Sky, formerly MakerDAO, explained: USDS backing and peg mechanics, the 4% Sky Savings Rate behind sUSDS, the Agent Network deploying $14.5B in collateral, SKY buybacks and governance concentration, the S&amp;P B- rating, and how it compares to Frankencoin. Risks and portfolio considerations.</div><div class="kg-bookmark-metadata"><img class="kg-bookmark-icon" src="/content/images/icon/IMG_6106-8acfd65a-0b9c-46b3-9549-249e9353a604.JPG" alt=""><span class="kg-bookmark-author">Sagix</span></div></div><div class="kg-bookmark-thumbnail"><img src="/content/images/2026/07/sky-makerdao-.jpg" alt=""></div></a></figure>

<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="/makerdao-scorecard/"><div class="kg-bookmark-content"><div class="kg-bookmark-title">Sky scorecard</div><div class="kg-bookmark-description">Discover Sky: Evolved MakerDAO with $6.5B+ stablecoin reserves. Pioneer DeFi bridging TradFi via USDS, Sky Savings, staking &amp; RWAs. Deflationary SKY token for governance. Dive into multi-chain insights on Sagix.io.</div><div class="kg-bookmark-metadata"><img class="kg-bookmark-icon" src="/content/images/icon/IMG_6106-8acfd65a-0b9c-46b3-9549-249e9353a604.JPG" alt=""><span class="kg-bookmark-author">Sagix</span></div></div><div class="kg-bookmark-thumbnail"><img src="/content/images/2025/11/sky.jpeg" alt=""></div></a></figure>

<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="/spark/"><div class="kg-bookmark-content"><div class="kg-bookmark-title">Spark</div><div class="kg-bookmark-description">Discover Spark Protocol: Sky's multi-chain lending powerhouse. Earn transparent yields on stablecoins via SparkLend, Savings, and Liquidity Layer. Backed by $6.5B reserves. Explore SPK governance token &amp; DeFi insights on Sagix.io.</div><div class="kg-bookmark-metadata"><img class="kg-bookmark-icon" src="/content/images/icon/IMG_6106-8acfd65a-0b9c-46b3-9549-249e9353a604.JPG" alt=""><span class="kg-bookmark-author">Sagix</span></div></div><div class="kg-bookmark-thumbnail"><img src="/content/images/2025/11/spk.png" alt=""></div></a></figure>

<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="/stablecoin-yield-vaults/"><div class="kg-bookmark-content"><div class="kg-bookmark-title">Stablecoin yield vaults: sUSDS, syrupUSDC, and steakUSDC</div><div class="kg-bookmark-description">Discover the booming stablecoin yield vaults: sUSDS (APY from protocol revenue &amp; RWAs), syrupUSDC (via institutional lending), and steakUSDC (through curated DeFi markets). Compare yields, risks, and strategies in our detailed guide. Grow your USD holdings </div><div class="kg-bookmark-metadata"><img class="kg-bookmark-icon" src="/content/images/icon/IMG_6106-8acfd65a-0b9c-46b3-9549-249e9353a604.JPG" alt=""><span class="kg-bookmark-author">Sagix</span></div></div><div class="kg-bookmark-thumbnail"><img src="/content/images/2026/01/f17f9f39-a997-4e94-a731-a984cd57668d.jpg" alt=""></div></a></figure>

---

## Legal disclaimers and disclosures

**Educational purpose only**: This content is provided exclusively for educational and historical research purposes. It should not be construed as investment advice, financial planning guidance, policy recommendations, or official economic analysis. Any contemporary parallels or policy discussions are presented as academic analysis, not recommendations for action. Historical patterns provide context for learning but do not predict future financial system outcomes or investment performance.

**AI-assisted research disclosure**: This historical analysis was researched and written with substantial assistance from artificial intelligence technology (Claude, Anthropic). While extensive efforts were made to verify all statistical claims, citations, and institutional analysis against authoritative sources, readers should independently verify any information before relying on it for academic, professional, investment, or policy purposes.

**Accuracy and liability limitations**: While extensive effort has been made to ensure historical accuracy through authoritative sources, the authors make no warranties about completeness, accuracy, or currency of information. Historical interpretation involves scholarly judgment and academic debate. Economic data may contain revisions, measurement inconsistencies, or reporting variations across time periods and institutional sources. The authors and publisher assume no responsibility for errors, omissions, or consequences arising from the use of this information, including any errors resulting from AI assistance. Users assume full responsibility for decisions or actions taken based on this content.

**Investment risk warning**: Historical financial analysis does not constitute investment advice or recommendations. Past performance, whether historical or hypothetical, does not guarantee future results. All investments carry risk of loss. Readers should conduct their own research and consult qualified financial advisors before making investment decisions.

**No professional relationship**: This content does not create any professional, advisory, fiduciary, or client relationship between the reader and The Genesis Address Publishing LLC, its authors, or affiliated entities. Readers seeking financial, investment, legal, regulatory, or policy guidance should consult qualified professionals licensed in their jurisdiction.

**Methodological note**: This analysis draws on Sky Frontier Foundation disclosures, Sky governance and forum records, Ethereum mainnet contract state read directly from Sky Protocol contracts, market data aggregators and press reporting. Figures read on-chain are stated with the block or date at which they were read. The numbered citation system allows readers to verify specific claims against original sources rather than relying on secondary interpretations.

**Conflict disclosure**: The author holds a position in SKY. The ixEDEL index deployed by the author on Reserve Protocol holds sUSDS, the Sky savings token discussed in this article; see the [July 2026 rebalance note](/sagix-club-edelweiss-ixedel-heads-into-its-first-rebalance-with-a-treasury-token-on-the-ballot/) for the current basket. These holdings should be considered when evaluating the information presented.

References to modern financial systems, cryptocurrency protocols, or DeFi mechanisms are made for educational comparison purposes only. These comparisons do not constitute endorsements, recommendations, or predictions about the performance or suitability of any current financial products or services.

Historical analysis of financial crises is provided for educational understanding of systemic risk patterns. This content does not predict future crises or recommend specific crisis preparation strategies. Readers should consult qualified professionals for personalized risk management advice.

**Publication information**: Last updated: December 2, 2026 | Series: Protocol Analysis | Publisher: The Genesis Address Publishing LLC

---

## Sources and references

[1] Sky Frontier Foundation. "Sky Frontier Foundation Announces Galaxy Digital-Led Investor Group Has Signed Agreement to Acquire ~3.2 Billion SKY Tokens to Enable Repayment of Largest stUSDS Borrowing Position." Press release, November 30, 2026. https://insights.skyeco.com/insights/sky-frontier-foundation-announces-sky-token-sale-to-galaxy-digital

[2] Sky Forum. "Request for a clear stUSDS withdrawal and liquidity plan." Discussion thread, November 23 to 24, 2026. https://forum.skyeco.com/t/request-for-a-clear-stusds-withdrawal-and-liquidity-plan/28450

[3] Sky.money. "stUSDS." Product page, accessed November 27 and December 2, 2026. https://app.sky.money/earn/stusds

[4] Sagix. "Sky Protocol: two engines, three rate worlds, and a reserve that is finally growing." September 2, 2026. https://www.sagix.io/sky-two-engines/

[5] BA Labs. "Risk Month in Review: November 2026." Sky Forum, December 1, 2026. https://forum.skyeco.com/t/risk-month-in-review-november-2026/28557

[6] Ethereum mainnet. Sky Protocol contract state read at block 26,543,105, December 2, 2026: LockstakeEngine (0xCe01C90dE7FD1bcFa39e237FE6D8D9F569e8A6a3), Vat and Jug for collateral type LSEV2-SKY-A, liquidation Clipper (0x836F56750517b1528B5078Cba4Ac4B94fBE4A399), governance Chief (0x929d9A1435662357F54AdcF64DcEE4d6b867a6f9), vote delegate 0x11a1bfb94234d79355c154a677da2fbe216510b5, SFF urn 0x3D25235b7c414cB67BF09561a33fd6CE62c11DCf. https://etherscan.io/address/0xCe01C90dE7FD1bcFa39e237FE6D8D9F569e8A6a3

[7] CoinGecko. "Sky (SKY) price history." Daily prices, November 19 to December 2, 2026, accessed December 2, 2026. https://www.coingecko.com/en/coins/sky

[8] Christensen, Rune (@RuneKek). Posts on X, November 19, 23 and 30, 2026. https://x.com/RuneKek

[9] Sky Forum. "Immediate one-off SKY buyback." Core Council thread, November 19 to 27, 2026. https://forum.skyeco.com/t/immediate-one-off-sky-buyback/28439

[10] Sky Forum. "Declaration of Out-of-Schedule Executive Vote: Sky Frontier Foundation Genesis Capital." November 25 to 27, 2026. https://forum.skyeco.com/t/declaration-of-out-of-schedule-executive-vote-sky-frontier-foundation-genesis-capital/28499

[11] Gomez, Estefano. "stUSDS holders accept 11% haircut on Curve as Sky's module hits full utilization." Crypto Briefing, November 25, 2026. https://cryptobriefing.com/stusds-holders-11-discount-curve-sky/

[12] Sky Governance. "Out-of-Schedule Spell: SFF Transfer, November 26, 2026." Executive vote page, accessed December 2, 2026. https://vote.sky.money/executive/template-executive-vote-out-of-schedule-spell-sff-transfer-november-26-2026

[13] Blockscout. Token transfers of vote delegate 0x11a1bfb94234d79355c154a677da2fbe216510b5, November 30 to December 1, 2026. https://eth.blockscout.com/address/0x11a1bfb94234d79355c154a677da2fbe216510b5

[14] Sky Forum. SFF announcement thread, with BlockPinned's on-chain settlement post of December 1, 2026. https://forum.skyeco.com/t/sky-frontier-foundation-announces-galaxy-digital-led-investor-group-has-signed-agreement-to-acquire-3-2-billion-sky-tokens-to-enable-repayment-of-largest-stusds-borrowing-position/28541

[15] Rodrigues, Francisco. "Galaxy Digital leads $103 million deal to help unfreeze Sky's stUSDS lending pool." CoinDesk, November 30, 2026. https://www.coindesk.com/business/2026/11/30/galaxy-digital-leads-usd103-million-deal-to-help-unfreeze-sky-s-stusds-lending-pool

[16] Jaupi, Jona. "Galaxy-led investors buy $103M in SKY tokens to ease liquidity crunch." Cointelegraph, November 30, 2026. https://cointelegraph.com/news/galaxy-leads-103m-sky-token-deal-to-repay-sky-co-founders-debt

[17] Sky Frontier Foundation. "Sky Frontier Foundation Publishes Q2 & Q3 2026 Transparency Report." November 5, 2026. https://insights.skyeco.com/insights/sff-q2-q3-2026-transparency-report

[18] Sky Governance. Address page for delegate 0x0431d97962d348d298e869855cbd3c4405e1ab57, accessed December 2, 2026. https://vote.sky.money/address/0x0431d97962d348d298e869855cbd3c4405e1ab57

[19] Phoenix Labs for Spark Assets Foundation. "SAEP-26: Strategic investment in SKY tokens." Sky Forum, November 30, 2026. https://forum.skyeco.com/t/saep-26-strategic-investment-in-sky-tokens/28542

[20] Grove Labs for Cedar Grove Ltd. "Grove Artifact Edit Proposal: Strategic Investment in SKY Tokens." Sky Forum, December 1, 2026. https://forum.skyeco.com/t/grove-artifact-edit-proposal-strategic-investment-in-sky-tokens/28552

Publisher: The Genesis Address Publishing LLC
