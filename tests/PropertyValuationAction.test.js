const { describe, it } = require('node:test');
const assert = require('assert');
const PropertyValuationAction = require('../actions/PropertyValuationAction');

describe('PropertyValuationAction.submitDataSets', () => {
    it('submits all Excel rows in order and reopens valuation page between rows', async () => {
        const callOrder = [];
        const mockAction = new PropertyValuationAction({});

        mockAction.openPropertyValuation = async () => {
            callOrder.push('openPropertyValuation');
        };
        mockAction.fillPropertyDetails = async (row) => {
            callOrder.push(`fill:${row.DataSetID}`);
        };
        mockAction.clickGetEstimate = async () => {
            callOrder.push('clickGetEstimate');
        };
        mockAction.waitForEstimatedValueOrLogin = async () => 'Login';

        const rows = [
            {
                DataSetID: 'TC_02_01_A',
                ProjectName: 'Andheri West',
                PropertyType: 'Flat',
                BHK: '1',
                SuperBuiltUpArea: 500,
                AreaUnit: 'Sq-ft',
                ExpectedResult: 'Login'
            },
            {
                DataSetID: 'TC_02_01_B',
                ProjectName: 'Andheri West',
                PropertyType: 'Flat',
                BHK: '2',
                SuperBuiltUpArea: 850,
                AreaUnit: 'Sq-ft',
                ExpectedResult: 'Login'
            },
            {
                DataSetID: 'TC_02_01_C',
                ProjectName: 'Andheri West',
                PropertyType: 'Flat',
                BHK: '3',
                SuperBuiltUpArea: 1200,
                AreaUnit: 'Sq-ft',
                ExpectedResult: 'Login'
            }
        ];

        const results = await mockAction.submitDataSets(rows);

        assert.deepStrictEqual(callOrder, [
            'fill:TC_02_01_A',
            'clickGetEstimate',
            'openPropertyValuation',
            'fill:TC_02_01_B',
            'clickGetEstimate',
            'openPropertyValuation',
            'fill:TC_02_01_C',
            'clickGetEstimate'
        ]);

        assert.deepStrictEqual(results, [
            { dataSetId: 'TC_02_01_A', expectedResult: 'Login', actualResult: 'Login' },
            { dataSetId: 'TC_02_01_B', expectedResult: 'Login', actualResult: 'Login' },
            { dataSetId: 'TC_02_01_C', expectedResult: 'Login', actualResult: 'Login' }
        ]);
    });

    it('rejects empty or non-array dataRows', async () => {
        const mockAction = new PropertyValuationAction({});
        await assert.rejects(() => mockAction.submitDataSets([]), /At least one Excel data row is required/);
        await assert.rejects(() => mockAction.submitDataSets(null), /At least one Excel data row is required/);
    });

    it('rejects rows missing required fields', async () => {
        const mockAction = new PropertyValuationAction({});
        const badRows = [
            {
                DataSetID: 'TC_02_01_BAD',
                ProjectName: 'Andheri West',
                PropertyType: 'Flat',
                BHK: '1',
                SuperBuiltUpArea: '',
                AreaUnit: 'Sq-ft',
                ExpectedResult: 'Login'
            }
        ];
        await assert.rejects(
            () => mockAction.submitDataSets(badRows),
            /missing required field: SuperBuiltUpArea/
        );
    });

    it('reports unexpected result clearly with DataSetID', async () => {
        const mockAction = new PropertyValuationAction({});
        mockAction.openPropertyValuation = async () => {};
        mockAction.fillPropertyDetails = async () => {};
        mockAction.clickGetEstimate = async () => {};
        mockAction.waitForEstimatedValueOrLogin = async () => 'Estimate';

        const rows = [
            {
                DataSetID: 'TC_02_01_A',
                ProjectName: 'Andheri West',
                PropertyType: 'Flat',
                BHK: '1',
                SuperBuiltUpArea: 500,
                AreaUnit: 'Sq-ft',
                ExpectedResult: 'Login'
            }
        ];

        const results = await mockAction.submitDataSets(rows);
        assert.throws(() => {
            for (const r of results) {
                assert.strictEqual(
                    r.actualResult.toLowerCase(),
                    r.expectedResult.toLowerCase(),
                    `DataSetID ${r.dataSetId}: expected "${r.expectedResult}", got "${r.actualResult}"`
                );
            }
        }, /DataSetID TC_02_01_A: expected "Login", got "Estimate"/);
    });
});
