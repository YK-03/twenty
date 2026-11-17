import { plainToClass } from 'class-transformer';

import { CastToLogLevelArray } from 'src/engine/core-modules/twenty-config/decorators/cast-to-log-level-array.decorator';
import { ConfigVariablesMetadata } from 'src/engine/core-modules/twenty-config/decorators/config-variables-metadata.decorator';
import { ConfigVariableType } from 'src/engine/core-modules/twenty-config/enums/config-variable-type.enum';
import { ConfigVariablesGroup } from 'src/engine/core-modules/twenty-config/enums/config-variables-group.enum';

class TestClass {
  @CastToLogLevelArray()
  logLevels?: any;
}

describe('CastToLogLevelArray Decorator', () => {
  it('should cast "log" to ["log"]', () => {
    const transformedClass = plainToClass(TestClass, { logLevels: 'log' });

    expect(transformedClass.logLevels).toStrictEqual(['log']);
  });

  it('should cast "error" to ["error"]', () => {
    const transformedClass = plainToClass(TestClass, { logLevels: 'error' });

    expect(transformedClass.logLevels).toStrictEqual(['error']);
  });

  it('should cast "warn" to ["warn"]', () => {
    const transformedClass = plainToClass(TestClass, { logLevels: 'warn' });

    expect(transformedClass.logLevels).toStrictEqual(['warn']);
  });

  it('should cast "debug" to ["debug"]', () => {
    const transformedClass = plainToClass(TestClass, { logLevels: 'debug' });

    expect(transformedClass.logLevels).toStrictEqual(['debug']);
  });

  it('should cast "verbose" to ["verbose"]', () => {
    const transformedClass = plainToClass(TestClass, { logLevels: 'verbose' });

    expect(transformedClass.logLevels).toStrictEqual(['verbose']);
  });

  it('should cast "performance" to ["performance"]', () => {
    const transformedClass = plainToClass(TestClass, {
      logLevels: 'performance',
    });

    expect(transformedClass.logLevels).toStrictEqual(['performance']);
  });

  it('should cast "verbose,error,warn" to ["verbose", "error", "warn"]', () => {
    const transformedClass = plainToClass(TestClass, {
      logLevels: 'verbose,error,warn',
    });

    expect(transformedClass.logLevels).toStrictEqual([
      'verbose',
      'error',
      'warn',
    ]);
  });

  it('should throw on invalid level "toto" with clear error message', () => {
    expect(() => plainToClass(TestClass, { logLevels: 'toto' })).toThrow(
      'Invalid log level(s): toto. Valid levels are: log, error, warn, debug, verbose, performance',
    );
  });

  it('should cast ["log"] to ["log"]', () => {
    const transformedClass = plainToClass(TestClass, { logLevels: ['log'] });

    expect(transformedClass.logLevels).toStrictEqual(['log']);
  });

  it('should cast ["error", "warn"] to ["error", "warn"]', () => {
    const transformedClass = plainToClass(TestClass, {
      logLevels: ['error', 'warn'],
    });

    expect(transformedClass.logLevels).toStrictEqual(['error', 'warn']);
  });

  it('should throw on ["verbose", "error", "toto"] listing only invalid levels', () => {
    expect(() =>
      plainToClass(TestClass, { logLevels: ['verbose', 'error', 'toto'] }),
    ).toThrow(
      'Invalid log level(s): toto. Valid levels are: log, error, warn, debug, verbose, performance',
    );
  });

  it('should return undefined when value is not a string or array', () => {
    const transformedClass = plainToClass(TestClass, { logLevels: 123 });

    expect(transformedClass.logLevels).toBeUndefined();
  });

  describe('when combined with ConfigVariablesMetadata (ConfigVariableType.ARRAY)', () => {
    class TestClassWithMetadata {
      @ConfigVariablesMetadata({
        group: ConfigVariablesGroup.LOGGING,
        description: 'Test log levels',
        type: ConfigVariableType.ARRAY,
        options: ['log', 'error', 'warn', 'debug', 'verbose', 'performance'],
        isEnvOnly: true,
      })
      @CastToLogLevelArray()
      logLevels: string[] = ['log', 'error', 'warn', 'performance'];
    }

    it('should correctly cast comma-separated string "error,warn"', () => {
      const transformedClass = plainToClass(TestClassWithMetadata, {
        logLevels: 'error,warn',
      });

      expect(transformedClass.logLevels).toStrictEqual(['error', 'warn']);
    });

    it('should correctly cast single string "error"', () => {
      const transformedClass = plainToClass(TestClassWithMetadata, {
        logLevels: 'error',
      });

      expect(transformedClass.logLevels).toStrictEqual(['error']);
    });

    it('should correctly cast JSON string array \'["error","warn"]\'', () => {
      const transformedClass = plainToClass(TestClassWithMetadata, {
        logLevels: '["error","warn"]',
      });

      expect(transformedClass.logLevels).toStrictEqual(['error', 'warn']);
    });

    it('should throw on invalid level "info"', () => {
      expect(() =>
        plainToClass(TestClassWithMetadata, { logLevels: 'info' }),
      ).toThrow(
        'Invalid log level(s): info. Valid levels are: log, error, warn, debug, verbose, performance',
      );
    });

    it('should keep default when property is unset', () => {
      const transformedClass = plainToClass(TestClassWithMetadata, {});

      expect(transformedClass.logLevels).toStrictEqual([
        'log',
        'error',
        'warn',
        'performance',
      ]);
    });
  });
});


