import {
    DividendClaimed as DividendClaimedEvent,
    StockExchanged as StockExchangedEvent,
} from "../generated/StockSystemLogic/StockSystemLogic";
import { DividendClaimed, StockExchanged } from "../generated/schema";

export function handleDividendClaimed(event: DividendClaimedEvent): void {
  let entity = new DividendClaimed(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  );
  entity.user = event.params.user;
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleStockExchanged(event: StockExchangedEvent): void {
  let entity = new StockExchanged(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  );
  entity.user = event.params.user;
  entity.isMixToStock = event.params.isMixToStock;
  entity.mixAmount = event.params.mixAmount;
  entity.stockAmount = event.params.stockAmount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}
