import {
  MachineDestroyedRecorded as MachineDestroyedRecordedEvent,
  MixRewardClaimed as MixRewardClaimedEvent,
  NodeCreated as NodeCreatedEvent,
  MixBalanceChanged as MixBalanceChangedEvent,
  DailyFuelDataUpdated as DailyFuelDataUpdatedEvent,
  NodesAmountUpdated as NodesAmountUpdatedEvent,
  PhoneBound as PhoneBoundEvent,
  PhoneUnbound as PhoneUnboundEvent,
  UserAddressChanged as UserAddressChangedEvent,
  UserPhoneChanged as UserPhoneChangedEvent,
} from "../generated/MiningMachineNodeSystem/MiningMachineNodeSystem";
import {
  MachineDestroyedRecorded,
  MixRewardClaimed,
  NodeCreated,
  MixBalanceChanged,
  DailyFuelDataUpdated,
  NodesAmountUpdated,
  PhoneBound,
  PhoneUnbound,
  UserAddressChanged,
  UserPhoneChanged,
} from "../generated/schema";

export function handleMachineDestroyedRecorded(
  event: MachineDestroyedRecordedEvent
): void {
  let entity = new MachineDestroyedRecorded(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.machineId = event.params.machineId;
  entity.newCount = event.params.newCount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleMixRewardClaimed(event: MixRewardClaimedEvent): void {
  let entity = new MixRewardClaimed(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.mixAmount = event.params.mixAmount;
  entity.dayTimestamp = event.params.dayTimestamp;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleNodeCreated(event: NodeCreatedEvent): void {
  let entity = new NodeCreated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.nodeId = event.params.nodeId;
  entity.machinesConsumed = event.params.machinesConsumed;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleMixBalanceChanged(event: MixBalanceChangedEvent): void {
  let entity = new MixBalanceChanged(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.from = event.params.from;
  entity.to = event.params.to;
  entity.amount = event.params.amount;
  entity.action = event.params.action;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleDailyFuelDataUpdated(
  event: DailyFuelDataUpdatedEvent
): void {
  let entity = new DailyFuelDataUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.dayTimestamp = event.params.dayTimestamp;
  entity.totalCount = event.params.totalCount;
  entity.totalFuelAmount = event.params.totalFuelAmount;
  entity.totalFuelValue = event.params.totalFuelValue;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleNodesAmountUpdated(
  event: NodesAmountUpdatedEvent
): void {
  let entity = new NodesAmountUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.oldValue = event.params.oldValue;
  entity.newValue = event.params.newValue;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handlePhoneBound(event: PhoneBoundEvent): void {
  let entity = new PhoneBound(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.phone = event.params.phone;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handlePhoneUnbound(event: PhoneUnboundEvent): void {
  let entity = new PhoneUnbound(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.phone = event.params.phone;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleUserAddressChanged(
  event: UserAddressChangedEvent
): void {
  let entity = new UserAddressChanged(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.phone = event.params.phone;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleUserPhoneChanged(event: UserPhoneChangedEvent): void {
  let entity = new UserPhoneChanged(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.oldPhone = event.params.oldPhone;
  entity.newPhone = event.params.newPhone;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}
