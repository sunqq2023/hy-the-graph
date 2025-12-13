import { newMockEvent } from "matchstick-as"
import { ethereum, BigInt, Address } from "@graphprotocol/graph-ts"
import {
  DailyFuelDataUpdated,
  MachineDestroyedRecorded,
  MixRewardClaimed,
  NodeCreated,
  NodesAmountUpdated
} from "../generated/MiningMachineNodeSystem/MiningMachineNodeSystem"

export function createDailyFuelDataUpdatedEvent(
  dayTimestamp: BigInt,
  totalCount: BigInt,
  totalFuelAmount: BigInt,
  totalFuelValue: BigInt
): DailyFuelDataUpdated {
  let dailyFuelDataUpdatedEvent =
    changetype<DailyFuelDataUpdated>(newMockEvent())

  dailyFuelDataUpdatedEvent.parameters = new Array()

  dailyFuelDataUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "dayTimestamp",
      ethereum.Value.fromUnsignedBigInt(dayTimestamp)
    )
  )
  dailyFuelDataUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "totalCount",
      ethereum.Value.fromUnsignedBigInt(totalCount)
    )
  )
  dailyFuelDataUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "totalFuelAmount",
      ethereum.Value.fromUnsignedBigInt(totalFuelAmount)
    )
  )
  dailyFuelDataUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "totalFuelValue",
      ethereum.Value.fromUnsignedBigInt(totalFuelValue)
    )
  )

  return dailyFuelDataUpdatedEvent
}

export function createMachineDestroyedRecordedEvent(
  user: Address,
  machineId: BigInt,
  newCount: BigInt
): MachineDestroyedRecorded {
  let machineDestroyedRecordedEvent =
    changetype<MachineDestroyedRecorded>(newMockEvent())

  machineDestroyedRecordedEvent.parameters = new Array()

  machineDestroyedRecordedEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  machineDestroyedRecordedEvent.parameters.push(
    new ethereum.EventParam(
      "machineId",
      ethereum.Value.fromUnsignedBigInt(machineId)
    )
  )
  machineDestroyedRecordedEvent.parameters.push(
    new ethereum.EventParam(
      "newCount",
      ethereum.Value.fromUnsignedBigInt(newCount)
    )
  )

  return machineDestroyedRecordedEvent
}

export function createMixRewardClaimedEvent(
  user: Address,
  mixAmount: BigInt,
  dayTimestamp: BigInt
): MixRewardClaimed {
  let mixRewardClaimedEvent = changetype<MixRewardClaimed>(newMockEvent())

  mixRewardClaimedEvent.parameters = new Array()

  mixRewardClaimedEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  mixRewardClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "mixAmount",
      ethereum.Value.fromUnsignedBigInt(mixAmount)
    )
  )
  mixRewardClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "dayTimestamp",
      ethereum.Value.fromUnsignedBigInt(dayTimestamp)
    )
  )

  return mixRewardClaimedEvent
}

export function createNodeCreatedEvent(
  user: Address,
  nodeId: BigInt,
  machinesConsumed: BigInt
): NodeCreated {
  let nodeCreatedEvent = changetype<NodeCreated>(newMockEvent())

  nodeCreatedEvent.parameters = new Array()

  nodeCreatedEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  nodeCreatedEvent.parameters.push(
    new ethereum.EventParam("nodeId", ethereum.Value.fromUnsignedBigInt(nodeId))
  )
  nodeCreatedEvent.parameters.push(
    new ethereum.EventParam(
      "machinesConsumed",
      ethereum.Value.fromUnsignedBigInt(machinesConsumed)
    )
  )

  return nodeCreatedEvent
}

export function createNodesAmountUpdatedEvent(
  oldValue: BigInt,
  newValue: BigInt
): NodesAmountUpdated {
  let nodesAmountUpdatedEvent = changetype<NodesAmountUpdated>(newMockEvent())

  nodesAmountUpdatedEvent.parameters = new Array()

  nodesAmountUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "oldValue",
      ethereum.Value.fromUnsignedBigInt(oldValue)
    )
  )
  nodesAmountUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newValue",
      ethereum.Value.fromUnsignedBigInt(newValue)
    )
  )

  return nodesAmountUpdatedEvent
}
