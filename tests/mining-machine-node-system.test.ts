import {
  assert,
  describe,
  test,
  clearStore,
  beforeAll,
  afterAll
} from "matchstick-as/assembly/index"
import { BigInt, Address } from "@graphprotocol/graph-ts"
import { DailyFuelDataUpdated } from "../generated/schema"
import { DailyFuelDataUpdated as DailyFuelDataUpdatedEvent } from "../generated/MiningMachineNodeSystem/MiningMachineNodeSystem"
import { handleDailyFuelDataUpdated } from "../src/mining-machine-node-system"
import { createDailyFuelDataUpdatedEvent } from "./mining-machine-node-system-utils"

// Tests structure (matchstick-as >=0.5.0)
// https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#tests-structure

describe("Describe entity assertions", () => {
  beforeAll(() => {
    let dayTimestamp = BigInt.fromI32(234)
    let totalCount = BigInt.fromI32(234)
    let totalFuelAmount = BigInt.fromI32(234)
    let totalFuelValue = BigInt.fromI32(234)
    let newDailyFuelDataUpdatedEvent = createDailyFuelDataUpdatedEvent(
      dayTimestamp,
      totalCount,
      totalFuelAmount,
      totalFuelValue
    )
    handleDailyFuelDataUpdated(newDailyFuelDataUpdatedEvent)
  })

  afterAll(() => {
    clearStore()
  })

  // For more test scenarios, see:
  // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#write-a-unit-test

  test("DailyFuelDataUpdated created and stored", () => {
    assert.entityCount("DailyFuelDataUpdated", 1)

    // 0xa16081f360e3847006db660bae1c6d1b2e17ec2a is the default address used in newMockEvent() function
    assert.fieldEquals(
      "DailyFuelDataUpdated",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "dayTimestamp",
      "234"
    )
    assert.fieldEquals(
      "DailyFuelDataUpdated",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "totalCount",
      "234"
    )
    assert.fieldEquals(
      "DailyFuelDataUpdated",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "totalFuelAmount",
      "234"
    )
    assert.fieldEquals(
      "DailyFuelDataUpdated",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "totalFuelValue",
      "234"
    )

    // More assert options:
    // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#asserts
  })
})
