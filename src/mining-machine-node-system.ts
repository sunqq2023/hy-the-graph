import {
  DailyFuelDataUpdated as DailyFuelDataUpdatedEvent,
  MachineDestroyedRecorded as MachineDestroyedRecordedEvent,
  MixRewardClaimed as MixRewardClaimedEvent,
  NodeCreated as NodeCreatedEvent,
  NodesAmountUpdated as NodesAmountUpdatedEvent
} from "../generated/MiningMachineNodeSystem/MiningMachineNodeSystem"
import {
  DailyFuelDataUpdated,
  MachineDestroyedRecorded,
  MixRewardClaimed,
  NodeCreated,
  NodesAmountUpdated
} from "../generated/schema"

export function handleDailyFuelDataUpdated(
  event: DailyFuelDataUpdatedEvent
): void {
  let entity = new DailyFuelDataUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.dayTimestamp = event.params.dayTimestamp
  entity.totalCount = event.params.totalCount
  entity.totalFuelAmount = event.params.totalFuelAmount
  entity.totalFuelValue = event.params.totalFuelValue

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleMachineDestroyedRecorded(
  event: MachineDestroyedRecordedEvent
): void {
  let entity = new MachineDestroyedRecorded(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.user = event.params.user
  entity.machineId = event.params.machineId
  entity.newCount = event.params.newCount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleMixRewardClaimed(event: MixRewardClaimedEvent): void {
  let entity = new MixRewardClaimed(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.user = event.params.user
  entity.mixAmount = event.params.mixAmount
  entity.dayTimestamp = event.params.dayTimestamp

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleNodeCreated(event: NodeCreatedEvent): void {
  let entity = new NodeCreated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.user = event.params.user
  entity.nodeId = event.params.nodeId
  entity.machinesConsumed = event.params.machinesConsumed

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleNodesAmountUpdated(event: NodesAmountUpdatedEvent): void {
  let entity = new NodesAmountUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.oldValue = event.params.oldValue
  entity.newValue = event.params.newValue

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
